CREATE TABLE subscription (
  id TEXT PRIMARY KEY NOT NULL,
  userId TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  periodEnd INTEGER NOT NULL,
  UNIQUE(userId, id)
);

CREATE TABLE entitlement (
  userId TEXT NOT NULL,
  subscriptionId TEXT NOT NULL,
  plan TEXT NOT NULL CHECK(plan = 'pro'),
  startsAt INTEGER NOT NULL,
  expiresAt INTEGER NOT NULL CHECK(expiresAt > startsAt),
  revokedAt INTEGER,
  PRIMARY KEY(userId, subscriptionId, plan),
  FOREIGN KEY(userId, subscriptionId) REFERENCES subscription(userId, id) ON DELETE CASCADE
);
