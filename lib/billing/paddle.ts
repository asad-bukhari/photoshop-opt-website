import 'server-only';
import type { D1Database } from 'better-auth';
import type { BillingEnv } from './config';
import { plans, sandbox } from './config';

declare global {
  interface CloudflareEnv extends BillingEnv {}
}

async function paddle(key: string, path: string, body?: object) {
  const response = await fetch('https://sandbox-api.paddle.com/' + path, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    redirect: 'error',
    cache: 'no-store',
    signal: AbortSignal.timeout(10000)
  });
  if (!response.ok) throw new Error('Sandbox request failed');
  return (await response.json()).data as {
    id: string;
    urls?: { general?: { overview?: string } };
    unit_price?: { amount: string; currency_code: string };
    billing_cycle?: { interval: string; frequency: number };
    status?: string;
  };
}

export async function customerFor(db: D1Database, userId: string) {
  const { results } = await db.prepare('SELECT customerId FROM paddle_customer WHERE userId=?')
    .bind(userId).all<{ customerId: string }>();
  return results[0]?.customerId;
}

export async function billingLink(env: CloudflareEnv, user: { id: string; email: string }, action: string) {
  const config = sandbox(env);
  if (!config) return null;
  const { DB } = env;
  let customer = await customerFor(DB, user.id);
  if (action === 'portal') {
    if (!customer) return null;
    const session = await paddle(config.key, 'customers/' + customer + '/portal-sessions', {});
    const url = new URL(session.urls?.general?.overview ?? '');
    return url.origin === 'https://sandbox-customer-portal.paddle.com' ? url.href : null;
  }
  if (action !== 'monthly' && action !== 'annual') return null;
  const plan = plans(env)[action];
  const now = Date.now();
  const lock = await DB.prepare(`INSERT INTO checkout_lock(userId,expiresAt)
    SELECT ?, ? WHERE NOT EXISTS (SELECT 1 FROM subscription WHERE userId=? AND status IN ('active','past_due','paused','trialing'))
    ON CONFLICT(userId) DO UPDATE SET expiresAt=excluded.expiresAt WHERE expiresAt <= ? RETURNING userId`)
    .bind(user.id, now + 60000, user.id, now).all();
  if (!lock.results.length) return null;
  try {
    const price = await paddle(config.key, 'prices/' + plan.id);
    if (price.status !== 'active' || price.unit_price?.amount !== String(plan.cents) ||
      price.unit_price.currency_code !== 'USD' || price.billing_cycle?.interval !== plan.interval ||
      price.billing_cycle.frequency !== 1) return null;
    if (!customer) {
      const created = await paddle(config.key, 'customers', { email: user.email });
      if (!/^ctm_[a-z0-9]+$/.test(created.id)) return null;
      customer = created.id;
      await DB.prepare('INSERT INTO paddle_customer(userId,customerId) VALUES (?,?)').bind(user.id, customer).all();
    }
    const previous = await DB.prepare(`SELECT transactionId,priceId FROM paddle_checkout
      WHERE customerId=? AND createdAt>? ORDER BY createdAt DESC LIMIT 1`)
      .bind(customer, now - 30 * 60000).all<{ transactionId: string; priceId: string }>();
    const pending = previous.results[0];
    let transaction = pending?.transactionId;
    if (pending) {
      if (pending.priceId !== plan.id) return null;
    } else {
      const created = await paddle(config.key, 'transactions', {
        customer_id: customer, items: [{ price_id: plan.id, quantity: 1 }], collection_mode: 'automatic'
      });
      if (!/^txn_[a-z0-9]+$/.test(created.id)) return null;
      transaction = created.id;
      await DB.prepare('INSERT INTO paddle_checkout VALUES (?,?,?,?)').bind(transaction, customer, plan.id, now).all();
    }
    const url = new URL(config.url);
    url.searchParams.set('transaction_id', transaction);
    return url.href;
  } finally {
    await DB.prepare('DELETE FROM checkout_lock WHERE userId=? AND expiresAt=?').bind(user.id, now + 60000).all();
  }
}
