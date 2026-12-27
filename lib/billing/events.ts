import type { D1Database } from 'better-auth';

export async function validSignature(raw: Uint8Array, header: string, secret: string, now = Date.now()) {
  const parts = header.split(';').map(part => part.trim());
  const timestamps = parts.filter(part => /^ts=\d+$/.test(part));
  const timestamp = timestamps[0]?.slice(3);
  if (!secret || timestamps.length !== 1 || Math.abs(Math.floor(now / 1000) - Number(timestamp)) > 5) return false;
  const encoder = new TextEncoder();
  const prefix = encoder.encode(timestamp + ':');
  const message = new Uint8Array(prefix.length + raw.length);
  message.set(prefix);
  message.set(raw, prefix.length);
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  for (const part of parts) {
    if (!/^h1=[a-f0-9]{64}$/i.test(part)) continue;
    const signature = Uint8Array.from(part.slice(3).match(/../g)!, pair => parseInt(pair, 16));
    if (await crypto.subtle.verify('HMAC', key, signature, message)) return true;
  }
  return false;
}

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? value as Record<string, unknown> : {};
}

function date(value: unknown) {
  const time = typeof value === 'string' ? Date.parse(value) : NaN;
  return Number.isFinite(time) ? time : null;
}

export function parseEvent(input: unknown, prices: string[]) {
  const { event_type: type, event_id: id, occurred_at, data } = object(input);
  const item = object(data);
  if (typeof type !== 'string') throw new Error('Missing type');
  const payment = type === 'transaction.completed' || type === 'transaction.payment_failed' || type === 'transaction.past_due';
  if (!payment && !/^subscription\.(created|updated|activated|resumed|paused|past_due|canceled|trialing)$/.test(type)) return null;
  const subscription = payment ? item.subscription_id : item.id;
  if (payment && !subscription) return null;
  const customer = item.customer_id;
  const occurred = date(occurred_at);
  if (typeof id !== 'string' || !id.startsWith('evt_') || occurred === null ||
    typeof customer !== 'string' || !customer.startsWith('ctm_') ||
    typeof subscription !== 'string' || !subscription.startsWith('sub_')) throw new Error('Invalid event');
  const line = Array.isArray(item.items) && item.items.length === 1 ? object(item.items[0]) : {};
  const price = object(line.price).id;
  const priceId = typeof price === 'string' && prices.includes(price) && line.quantity === 1 ? price : null;
  const period = object(payment ? item.billing_period ?? line.billing_period : item.current_billing_period);
  const start = date(period.starts_at);
  const end = date(period.ends_at);
  const status = payment ? (type === 'transaction.completed' && item.status === 'completed' ? 'completed' : 'failed')
    : typeof item.status === 'string' ? item.status : 'invalid';
  if ((status === 'active' || (status === 'completed' && (start || end))) && (!start || !end || end <= start)) throw new Error('Invalid period');
  const transactionId = payment ? item.id : type === 'subscription.created' ? item.transaction_id : null;
  const transaction = typeof transactionId === 'string' ? transactionId : null;
  return { id, occurred, subscription, customer, transaction, priceId, kind: payment ? 'payment' : 'subscription', status, start, end };
}

type Event = NonNullable<ReturnType<typeof parseEvent>>;

export function statements(e: Event): [string, (string | number | null)[]][] {
  return [
    [`INSERT INTO paddle_event
      SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM paddle_customer WHERE customerId = ?)
      ON CONFLICT(eventId) DO NOTHING`,
    [e.id, e.occurred, e.subscription, e.customer, e.transaction, e.priceId, e.kind, e.status, e.start, e.end, e.customer]],
    [`UPDATE paddle_event AS p SET (startsAt,endsAt) = (
        SELECT s.startsAt,s.endsAt FROM paddle_event s
        WHERE s.kind='subscription' AND s.transactionId=p.transactionId AND s.subscriptionId=p.subscriptionId
          AND s.customerId=p.customerId AND s.priceId=p.priceId AND s.status='active'
        ORDER BY s.occurredAt LIMIT 1
      ) WHERE p.subscriptionId=? AND p.customerId=? AND p.kind='payment'
        AND p.status='completed' AND p.startsAt IS NULL`, [e.subscription, e.customer]],
    [`INSERT INTO subscription(id,userId,status,periodEnd,customerId,priceId,lastEventAt)
      SELECT subscriptionId,userId,status,COALESCE(endsAt,0),customerId,priceId,lastEventAt
      FROM paddle_state WHERE subscriptionId = ? AND customerId = ?
      ON CONFLICT(id) DO UPDATE SET status=excluded.status,periodEnd=excluded.periodEnd,
        priceId=excluded.priceId,lastEventAt=excluded.lastEventAt
      WHERE subscription.userId=excluded.userId AND subscription.customerId=excluded.customerId`, [e.subscription, e.customer]],
    [`DELETE FROM entitlement WHERE subscriptionId = ? AND revokedAt IS NULL AND EXISTS
      (SELECT 1 FROM subscription WHERE id = ? AND customerId = ?)`, [e.subscription, e.subscription, e.customer]],
    [`INSERT INTO entitlement(userId,subscriptionId,plan,startsAt,expiresAt)
      SELECT s.userId,s.id,'pro',p.startsAt,p.endsAt FROM subscription s JOIN paddle_state p
      ON p.subscriptionId=s.id AND p.customerId=s.customerId
      WHERE s.id = ? AND s.customerId = ? AND s.status='active' AND p.endsAt > p.startsAt
      ON CONFLICT(userId,subscriptionId,plan) DO UPDATE SET
        startsAt=excluded.startsAt, expiresAt=excluded.expiresAt`, [e.subscription, e.customer]]
  ];
}

export async function applyEvent(db: D1Database, event: Event) {
  await db.batch(statements(event).map(([sql, values]) => db.prepare(sql).bind(...values)));
}
