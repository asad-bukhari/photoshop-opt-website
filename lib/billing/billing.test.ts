import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { createHmac } from 'node:crypto';
import { afterEach, expect, it, vi } from 'vitest';
import { proQuery } from '@/lib/auth/access';
import { applyEvent, parseEvent, validSignature } from './events';
import { billingLink } from './paddle';
import { sandbox } from './config';

vi.mock('server-only', () => ({}));

function database() {
  const db = new DatabaseSync(':memory:');
  for (const name of ['0001_auth','0002_access','0003_billing','0004_checkout_lock']) {
    db.exec(readFileSync('migrations/' + name + '.sql', 'utf8'));
  }
  db.exec("INSERT INTO user(id,name,email,createdAt,updatedAt) VALUES ('a','A','a@example.test',0,0)");
  return db;
}

const db = database();
const env = {
  BETTER_AUTH_URL: 'http://localhost:3000',
  PADDLE_SANDBOX_API_KEY: 'pdl_sdbx_fixture',
  PADDLE_SANDBOX_CHECKOUT_URL: 'https://demo.sandbox.paddle.io/checkout/hsc_1',
  PADDLE_SANDBOX_WEBHOOK_SECRET: 'fixture',
  PADDLE_MONTHLY_PRICE_ID: 'pri_month',
  PADDLE_ANNUAL_PRICE_ID: 'pri_year',
  DB: {
    prepare(sql: string) {
      return { bind: (...args: string[]) => ({
        all: async () => ({ results: db.prepare(sql).all(...args) })
      }) };
    },
    async batch(stmts: { all: () => Promise<unknown> }[]) {
      for (const stmt of stmts) await stmt.all();
    }
  }
} as unknown as CloudflareEnv;

afterEach(() => {
  db.exec('DELETE FROM paddle_customer; DELETE FROM subscription; DELETE FROM checkout_lock');
  vi.unstubAllGlobals();
});

const prices = ['pri_month','pri_year'];
const user = { id: 'a', email: 'a@example.test' };
const date = (day: number) => new Date(day * 86400000).toISOString();
const allowed = (day: number) => Boolean(db.prepare(proQuery).get({ '1': 'a', '2': day * 86400000 }));

function link() {
  db.exec("INSERT INTO paddle_customer VALUES ('a','ctm_a'); INSERT INTO paddle_checkout VALUES ('txn_a','ctm_a','pri_month',0)");
}

async function send(day: number, status: string, from = 1, to = 31, extra = {}) {
  const paid = status === 'completed' || status === 'payment_failed';
  const period = { starts_at: date(from), ends_at: date(to) };
  const event = parseEvent({
    event_id: 'evt_' + day + status, occurred_at: date(day),
    event_type: paid ? 'transaction.' + status : 'subscription.updated',
    data: {
      status, id: paid ? 'txn_a' : 'sub_a', customer_id: 'ctm_a', subscription_id: 'sub_a',
      billing_period: period, current_billing_period: period, items: [{ price: { id: 'pri_month' }, quantity: 1 }],
      ...extra
    }
  }, prices);
  await applyEvent(env.DB, event!);
}

it('verifies exact signed bytes, rotated signatures and freshness', async () => {
  const raw = new TextEncoder().encode('{ "a":1 }');
  const signature = createHmac('sha256', 'fixture').update('100:').update(raw).digest('hex');
  const header = 'ts=100;h1=' + '0'.repeat(64) + ';h1=' + signature;
  expect(await validSignature(raw, header, 'fixture', 100000)).toBe(true);
  expect(await validSignature(raw, header, 'fixture', 106000)).toBe(false);
  expect(await validSignature(raw, header, 'other', 100000)).toBe(false);
  raw[0] = 32;
  expect(await validSignature(raw, header, 'fixture', 100000)).toBe(false);
});

it('requires a paid checkout and active subscription and ignores duplicates', async () => {
  link();
  await send(2, 'completed');
  expect(allowed(3)).toBe(false);
  await send(1, 'active');
  await send(2, 'completed');
  expect(allowed(3)).toBe(true);
  expect(db.prepare('SELECT COUNT(*) AS n FROM paddle_event').get()?.n).toBe(2);
  expect(allowed(31)).toBe(false);
});

it('preserves an explicit revocation when a completed payment is redelivered', async () => {
  link();
  await send(1, 'active');
  await send(2, 'completed');
  const before = allowed(3);
  db.prepare('UPDATE entitlement SET revokedAt = ? WHERE subscriptionId = ?').run(4 * 86400000, 'sub_a');
  const revoked = allowed(5);
  await send(2, 'completed');
  expect({ before, revoked, replayed: allowed(6) }).toEqual({ before: true, revoked: false, replayed: false });
  expect(db.prepare('SELECT revokedAt FROM entitlement WHERE subscriptionId = ?').get('sub_a')?.revokedAt).toBe(4 * 86400000);
  expect(db.prepare('SELECT COUNT(*) AS n FROM paddle_event').get()?.n).toBe(2);
});

it('keeps the original revocation through recovery, cancellation and a new paid period', async () => {
  link();
  await send(1, 'active');
  await send(2, 'completed');
  const revokedAt = 3 * 86400000;
  db.prepare('UPDATE entitlement SET revokedAt = ? WHERE subscriptionId = ?').run(revokedAt, 'sub_a');
  const denied = (day: number) => {
    expect(db.prepare('SELECT revokedAt FROM entitlement WHERE subscriptionId = ?').get('sub_a')?.revokedAt).toBe(revokedAt);
    expect(allowed(day)).toBe(false);
  };
  await send(5, 'payment_failed');
  denied(5);
  await send(6, 'completed', 1, 31, { id: 'txn_retry' });
  denied(6);
  await send(8, 'canceled');
  await send(7, 'active');
  denied(9);
  await send(10, 'active');
  denied(10);
  await send(31, 'active', 31, 60);
  denied(31);
  await send(32, 'completed', 31, 60, { id: 'txn_renew' });
  denied(33);
  db.exec("UPDATE entitlement SET revokedAt=NULL WHERE subscriptionId='sub_a'");
  expect(allowed(30)).toBe(false);
  expect(allowed(33)).toBe(true);
  expect(allowed(60)).toBe(false);
});

it('isolates a revoked subscription from another paying account', async () => {
  link();
  await send(1, 'active');
  await send(2, 'completed');
  db.exec(`UPDATE entitlement SET revokedAt=1 WHERE subscriptionId='sub_a';
    INSERT INTO user(id,name,email,createdAt,updatedAt) VALUES ('b','B','b@example.test',0,0);
    INSERT INTO paddle_customer VALUES ('b','ctm_b');
    INSERT INTO paddle_checkout VALUES ('txn_b','ctm_b','pri_month',0)`);
  try {
    await send(3, 'active', 1, 31, { customer_id: 'ctm_b', id: 'sub_b' });
    await send(4, 'completed', 1, 31, { customer_id: 'ctm_b', subscription_id: 'sub_b', id: 'txn_b' });
    await send(5, 'active');
    expect(allowed(6)).toBe(false);
    expect(db.prepare(proQuery).get({ '1': 'b', '2': 6 * 86400000 })).toBeTruthy();
  } finally {
    db.exec("DELETE FROM user WHERE id='b'");
  }
});

it('extends only on paid renewal and rejects late payment and lifecycle events', async () => {
  link();
  await send(1, 'active');
  await send(2, 'completed');
  await send(31, 'active', 31, 60);
  expect(allowed(32)).toBe(false);
  await send(32, 'completed', 31, 60, { id: 'txn_renew' });
  await send(30, 'payment_failed');
  expect(allowed(33)).toBe(true);
  await send(34, 'payment_failed');
  expect(allowed(35)).toBe(false);
  await send(36, 'completed', 31, 60, { id: 'txn_retry' });
  expect(allowed(37)).toBe(true);
  await send(38, 'canceled');
  await send(37, 'active', 31, 60);
  expect(allowed(39)).toBe(false);
});

it('keeps scheduled cancellation active through the paid period', async () => {
  link();
  await send(2, 'completed');
  await send(3, 'active', 1, 31, { scheduled_change: { action: 'cancel', effective_at: date(31) } });
  expect(allowed(30)).toBe(true);
  expect(allowed(31)).toBe(false);
});

it('matches a missing initial billing period only to the exact creation transaction', async () => {
  link();
  await send(2, 'completed', 1, 31, { billing_period: null });
  await send(3, 'active');
  expect(allowed(4)).toBe(false);
  const created = parseEvent({
    event_id: 'evt_created', event_type: 'subscription.created', occurred_at: date(1),
    data: { id: 'sub_a', customer_id: 'ctm_a', transaction_id: 'txn_a', status: 'active',
      items: [{ price: { id: 'pri_month' }, quantity: 1 }],
      current_billing_period: { starts_at: date(1), ends_at: date(31) } }
  }, prices);
  await applyEvent(env.DB, created!);
  expect(allowed(4)).toBe(true);
  expect(allowed(31)).toBe(false);
});

it('rejects unlinked transactions, customers and mismatched prices', async () => {
  link();
  await send(1, 'active');
  await send(2, 'completed', 1, 31, { id: 'txn_other' });
  await send(3, 'completed', 1, 31, { customer_id: 'ctm_other' });
  await send(4, 'completed', 1, 31, { items: [{ price: { id: 'pri_year' }, quantity: 1 }] });
  expect(allowed(5)).toBe(false);
});

it('accepts current and legacy bare sandbox checkout links only', () => {
  for (const url of ['https://sandbox-pay.paddle.io/hsc_test-1','https://sandbox-pay.paddle.io/checkout/hsc_test-1','https://demo.sandbox.paddle.io/checkout/hsc_test-1']) {
    expect(sandbox({ ...env, PADDLE_SANDBOX_CHECKOUT_URL: url })?.url).toBe(url);
  }
  for (const url of ['http://sandbox-pay.paddle.io/hsc_1','https://pay.paddle.io/hsc_1','https://sandbox-pay.paddle.io.evil.test/hsc_1','https://sandbox-pay.paddle.io/hsc_1?transaction_id=txn_1','https://sandbox-pay.paddle.io/hsc_1#test','https://sandbox-pay.paddle.io/other/hsc_1']) {
    expect(sandbox({ ...env, PADDLE_SANDBOX_CHECKOUT_URL: url })).toBeNull();
  }
});

it('rejects live checkout hosts, live keys, and missing configuration', () => {
  expect(sandbox({})).toBeNull();
  expect(sandbox({ ...env, PADDLE_SANDBOX_CHECKOUT_URL: 'https://pay.paddle.io/checkout/hsc_1' })).toBeNull();
  expect(sandbox({ ...env, PADDLE_SANDBOX_API_KEY: 'pdl_live_1' })).toBeNull();
});

it('discards unrelated personal fields when normalizing a billing event', async () => {
  const event = parseEvent({
    event_id: 'evt_private', occurred_at: date(2), event_type: 'transaction.completed',
    data: {
      id: 'txn_a', subscription_id: 'sub_a', customer_id: 'ctm_a', status: 'completed',
      billing_period: { starts_at: date(1), ends_at: date(31) },
      items: [{ price: { id: 'pri_month' }, quantity: 1 }],
      customer: { email: user.email, name: 'Synthetic' }, address: { city: 'Example' },
      custom_data: { filename: 'sample.pdf' }
    }
  }, prices);
  expect(event).toEqual({
    id: 'evt_private', occurred: 2 * 86400000, subscription: 'sub_a', customer: 'ctm_a',
    transaction: 'txn_a', priceId: 'pri_month', kind: 'payment', status: 'completed',
    start: 86400000, end: 31 * 86400000
  });
});

it('uses only sandbox APIs, reuses a pending transaction and grants no access from checkout', async () => {
  const mock = vi.fn(async (url: string, init: RequestInit) => {
    expect(url.startsWith('https://sandbox-api.paddle.com/')).toBe(true);
    const data = url.includes('prices/') ? { status: 'active', unit_price: { amount: '799', currency_code: 'USD' }, billing_cycle: { interval: 'month', frequency: 1 } }
      : url.endsWith('portal-sessions') ? { urls: { general: { overview: 'https://sandbox-customer-portal.paddle.com/test' } } }
      : { id: url.endsWith('customers') ? 'ctm_a' : 'txn_a' };
    return Response.json({ data });
  });
  vi.stubGlobal('fetch', mock);
  expect(await billingLink(env, user, 'portal')).toBeNull();
  const url = await billingLink(env, user, 'monthly');
  expect(url).toContain('transaction_id=txn_a');
  expect(await billingLink(env, user, 'monthly')).toBe(url);
  expect(mock.mock.calls.filter(([path]) => path.endsWith('transactions'))).toHaveLength(1);
  expect(allowed(2)).toBe(false);
  expect(await billingLink(env, user, 'portal')).toBe('https://sandbox-customer-portal.paddle.com/test');
  expect(mock.mock.calls.map(([path, init]) => [
    path.replace('https://sandbox-api.paddle.com/', ''),
    init.body ? JSON.parse(String(init.body)) : null
  ])).toEqual([
    ['prices/pri_month', null],
    ['customers', { email: user.email }],
    ['transactions', { customer_id: 'ctm_a', items: [{ price_id: 'pri_month', quantity: 1 }], collection_mode: 'automatic' }],
    ['prices/pri_month', null],
    ['customers/ctm_a/portal-sessions', {}]
  ]);
});

it('refuses sandbox billing in production even if every sandbox secret is present', async () => {
  const accidental = { ...env, BETTER_AUTH_URL: 'https://zaibitools.com', PRODUCTION_AUTH_ENABLED: 'true' };
  expect(sandbox(accidental)).toBeNull();
  expect(sandbox({ ...accidental, PRODUCTION_AUTH_ENABLED: undefined })).toBeNull();
  expect(sandbox({ ...env, PRODUCTION_AUTH_ENABLED: 'true' })).toBeNull();
  expect(sandbox({ ...env, BETTER_AUTH_URL: undefined })).toBeNull();
  const fetch = vi.fn();
  vi.stubGlobal('fetch', fetch);
  expect(await billingLink(accidental, user, 'monthly')).toBeNull();
  expect(fetch).not.toHaveBeenCalled();
});
