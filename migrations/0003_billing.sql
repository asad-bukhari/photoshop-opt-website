CREATE TABLE paddle_customer (
  userId TEXT PRIMARY KEY NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  customerId TEXT NOT NULL UNIQUE
);

CREATE TABLE paddle_checkout (
  transactionId TEXT PRIMARY KEY NOT NULL,
  customerId TEXT NOT NULL REFERENCES paddle_customer(customerId) ON DELETE CASCADE,
  priceId TEXT NOT NULL,
  createdAt INTEGER NOT NULL
);
CREATE INDEX checkout_customer ON paddle_checkout(customerId, createdAt);

CREATE TABLE paddle_event (
  eventId TEXT PRIMARY KEY NOT NULL,
  occurredAt INTEGER NOT NULL,
  subscriptionId TEXT NOT NULL,
  customerId TEXT NOT NULL REFERENCES paddle_customer(customerId) ON DELETE CASCADE,
  transactionId TEXT,
  priceId TEXT,
  kind TEXT NOT NULL CHECK(kind IN ('payment','subscription')),
  status TEXT NOT NULL,
  startsAt INTEGER,
  endsAt INTEGER
);
CREATE INDEX paddle_history ON paddle_event(subscriptionId, customerId, kind, occurredAt DESC);

ALTER TABLE subscription ADD COLUMN customerId TEXT;
ALTER TABLE subscription ADD COLUMN priceId TEXT;
ALTER TABLE subscription ADD COLUMN lastEventAt INTEGER;

CREATE VIEW paddle_state AS
WITH latest AS (
  SELECT *, ROW_NUMBER() OVER (
    PARTITION BY subscriptionId, customerId, kind
    ORDER BY occurredAt DESC, status IN ('active','completed'), eventId DESC
  ) AS position FROM paddle_event
)
SELECT s.subscriptionId, c.userId, c.customerId, s.priceId,
  MAX(s.occurredAt, p.occurredAt) AS lastEventAt,
  MAX(s.startsAt, p.startsAt) AS startsAt,
  MIN(s.endsAt, p.endsAt) AS endsAt,
  CASE WHEN s.status <> 'active' THEN s.status
       WHEN p.status <> 'completed' THEN 'past_due'
       WHEN s.priceId IS NULL OR p.priceId IS NOT s.priceId THEN 'invalid'
       ELSE 'active' END AS status
FROM latest s
JOIN latest p ON p.subscriptionId = s.subscriptionId AND p.customerId = s.customerId
JOIN paddle_customer c ON c.customerId = s.customerId
WHERE s.kind = 'subscription' AND p.kind = 'payment' AND s.position = 1 AND p.position = 1
AND EXISTS (
  SELECT 1 FROM paddle_event e JOIN paddle_checkout t ON t.transactionId = e.transactionId
  WHERE e.subscriptionId = s.subscriptionId AND e.customerId = c.customerId
    AND t.customerId = c.customerId AND t.priceId = e.priceId
    AND e.kind = 'payment' AND e.status = 'completed'
);
