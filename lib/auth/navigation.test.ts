import { describe, expect, it, vi } from 'vitest';
import { accountNavigationLink, accountToolNavigation, navigationFromStatus } from './navigation';
import { isAccountOrigin } from './origin';
import { requireTool } from '@/lib/data/tools';
import { GET } from '@/app/api/account/navigation/route';
import { authConfigured, getProAccess } from '@/lib/auth/server';

vi.mock('@/lib/auth/server', () => ({ authConfigured: vi.fn(), getProAccess: vi.fn() }));

describe('account navigation', () => {
  it('allows the exact production origin and local origin shape', () => {
    expect(isAccountOrigin('http://localhost:3000')).toBe(true);
    expect(isAccountOrigin('https://zaibitools.com')).toBe(true);
    for (const origin of ['https://zaibitools.com.evil.test','http://127.0.0.1:3000','https://localhost:3000','http://localhost.evil.test:3000']) {
      expect(isAccountOrigin(origin)).toBe(false);
    }
  });
  it('maps only server statuses to an account button', () => {
    expect(accountNavigationLink(navigationFromStatus(200))).toEqual({ href: '/account', label: 'My Account' });
    expect(accountNavigationLink(navigationFromStatus(403))?.href).toBe('/account');
    expect(accountNavigationLink(navigationFromStatus(401))?.href).toBe('/sign-in');
    for (const status of [404, 500, 503]) expect(accountNavigationLink(navigationFromStatus(status))).toBeNull();
  });
  it('routes paid members to both guarded editors, free accounts to account and public visitors to previews', () => {
    for (const slug of ['bulk-image-processor','bulk-pdf-generator']) {
      const tool = requireTool(slug);
      expect(accountToolNavigation(tool, 'pro').href).toBe('/account/' + slug);
      expect(accountToolNavigation(tool, 'pro').name).not.toContain('unavailable');
      expect(accountToolNavigation(tool, 'free').href).toBe('/account');
      for (const state of ['signed-out','unavailable'] as const) {
        expect(accountToolNavigation(tool, state).href).toBe('/' + slug);
        expect(accountToolNavigation(tool, state).name).toBe(tool.name);
      }
    }
    const free = requireTool('image-compressor');
    for (const state of ['pro','free','signed-out','unavailable'] as const) {
      expect(accountToolNavigation(free, state)).toEqual({ href: '/image-compressor', name: free.name, actionLabel: free.actionLabel });
    }
  });
  it('returns only a no-store status and disables the route outside a configured origin', async () => {
    vi.mocked(authConfigured).mockReturnValue(true);
    const foreign = await GET(new Request('https://zaibitools.com.evil.test/api/account/navigation'));
    expect(foreign.status).toBe(503);
    expect(getProAccess).not.toHaveBeenCalled();
    const req = new Request('http://localhost:3000/api/account/navigation');
    vi.mocked(authConfigured).mockReturnValue(false);
    expect((await GET(req)).status).toBe(503);
    expect((await GET(new Request('https://zaibitools.com/api/account/navigation'))).status).toBe(503);
    expect(authConfigured).toHaveBeenLastCalledWith('https://zaibitools.com');
    vi.mocked(authConfigured).mockReturnValue(true);
    for (const decision of [{ status: 401 }, { status: 403, userId: 'test', email: 'test@example.test' }, { status: 200, userId: 'test', email: 'test@example.test' }, { status: 503 }] as const) {
      vi.mocked(getProAccess).mockResolvedValueOnce(decision);
      const response = await GET(req);
      expect(getProAccess).toHaveBeenLastCalledWith({ disableRefresh: true });
      expect(response.status).toBe(decision.status);
      expect(response.headers.get('cache-control')).toBe('private, no-store');
      expect(await response.text()).toBe('');
      expect(response.headers.has('set-cookie')).toBe(false);
    }
  });
});
