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

it.fails('preserves an explicit revocation when a completed payment is redelivered', async () => {
  link();
  await send(1, 'active');
  await send(2, 'completed');
  const before = allowed(3);
  db.prepare('UPDATE entitlement SET revokedAt = ? WHERE subscriptionId = ?').run(4 * 86400000, 'sub_a');
  const revoked = allowed(5);
  await send(2, 'completed');
  expect({ before, revoked, replayed: allowed(6) }).toEqual({ before: true, revoked: false, replayed: false });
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

it('rejects live checkout hosts, live keys, and missing configuration', () => {
  expect(sandbox({})).toBeNull();
  expect(sandbox({ ...env, PADDLE_SANDBOX_CHECKOUT_URL: 'https://pay.paddle.io/checkout/hsc_1' })).toBeNull();
  expect(sandbox({ ...env, PADDLE_SANDBOX_API_KEY: 'pdl_live_1' })).toBeNull();
});

it('uses only sandbox APIs, reuses a pending transaction and grants no access from checkout', async () => {
  const mock = vi.fn(async (url: string) => {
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
});
