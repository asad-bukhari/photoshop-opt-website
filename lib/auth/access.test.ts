import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { expect, it, vi } from 'vitest';
import { checkAccess, proQuery } from './access';

const identify = async () => ({ id: 'a', email: 'a@example.test', role: 'pro' });

it('denies missing sessions without querying entitlements', async () => {
  const lookup = vi.fn();
  expect(await checkAccess(async () => null, lookup)).toEqual({ status: 401 });
  expect(lookup).not.toHaveBeenCalled();
});

it('ignores claimed roles and fails closed on storage errors', async () => {
  expect((await checkAccess(identify, async () => false)).status).toBe(403);
  const fail = async () => { throw new Error(); };
  expect(await checkAccess(fail, async () => true)).toEqual({ status: 503 });
  expect(await checkAccess(identify, fail)).toEqual({ status: 503 });
});

it('enforces ownership, subscription status, revocation and both expiry boundaries', async () => {
  const db = new DatabaseSync(':memory:');
  try {
    for (const file of ['0001_auth', '0002_access']) {
      db.exec(readFileSync(`migrations/${file}.sql`, 'utf8'));
    }
    db.exec(`
      INSERT INTO user(id,name,email,createdAt,updatedAt) VALUES
        ('a','A','a@example.test',0,0), ('b','B','b@example.test',0,0);
      INSERT INTO subscription VALUES ('sub','a','active',30);
      INSERT INTO entitlement VALUES ('a','sub','pro',10,20,NULL);
    `);
    const query = db.prepare(proQuery);
    const allowed = (id: string, now: number) => Boolean(query.get({ '1': id, '2': now }));
    expect((await checkAccess(identify, async id => allowed(id, 10))).status).toBe(200);
    expect(allowed('b', 10)).toBe(false);
    expect(allowed('a', 9)).toBe(false);
    expect(allowed('a', 20)).toBe(false);
    db.exec("UPDATE subscription SET status='inactive'");
    expect(allowed('a', 15)).toBe(false);
    db.exec("UPDATE subscription SET status='active', periodEnd=15");
    expect(allowed('a', 15)).toBe(false);
    db.exec('UPDATE entitlement SET revokedAt=12');
    expect(allowed('a', 13)).toBe(false);
  } finally {
    db.close();
  }
});
