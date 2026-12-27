import { expect, it, vi } from 'vitest';
import { GET } from '@/app/api/pro/access/route';
import { getProAccess } from '@/lib/auth/server';

vi.mock('@/lib/auth/server', () => ({ getProAccess: vi.fn() }));

it('rechecks access for each batch without returning identity or caching decisions', async () => {
  const identity = { userId: 'synthetic', email: 'user@example.test' };
  const decisions = [
    { status: 401 }, { status: 200, ...identity }, { status: 403, ...identity }, { status: 503 }
  ] as const;
  for (const decision of decisions) {
    vi.mocked(getProAccess).mockResolvedValueOnce(decision);
    const response = await GET();
    expect(response.status).toBe(decision.status);
    expect(response.headers.get('cache-control')).toBe('private, no-store');
    expect(await response.text()).toBe('');
  }
  expect(getProAccess).toHaveBeenCalledTimes(decisions.length);
});
