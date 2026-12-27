type Identity = { id: string; email: string };
type Access =
  | { status: 401 }
  | { status: 503 }
  | { status: 403 | 200; userId: string; email: string };

export const proQuery = `
  SELECT 1 AS allowed FROM entitlement e
  JOIN subscription s ON s.id = e.subscriptionId AND s.userId = e.userId
  WHERE e.userId = ?1 AND e.plan = 'pro' AND e.revokedAt IS NULL
    AND e.startsAt <= ?2 AND e.expiresAt > ?2
    AND s.status = 'active' AND s.periodEnd > ?2
  LIMIT 1`;

export async function checkAccess(
  identify: () => Promise<Identity | null>,
  hasPro: (id: string) => Promise<boolean>
): Promise<Access> {
  try {
    const user = await identify();
    if (!user) return { status: 401 };
    return { status: await hasPro(user.id) ? 200 : 403, userId: user.id, email: user.email };
  } catch {
    return { status: 503 };
  }
}
