import { expect, it, vi } from 'vitest';
import { authConfigured } from './server';
import { POST as auth } from '@/app/api/auth/[...all]/route';
import { POST as billing } from '@/app/api/billing/[action]/route';
import { POST as webhook } from '@/app/api/billing/webhook/route';
import { GET as navigation } from '@/app/api/account/navigation/route';

vi.mock('server-only', () => ({}));
vi.mock('@opennextjs/cloudflare', () => ({ getCloudflareContext: () => ({ env: {} }) }));

it('keeps sign-in and billing disabled without local bindings', async () => {
  expect(authConfigured()).toBe(false);
  const post = (path: string) => new Request('https://zaibitools.com/api/' + path, { method: 'POST' });
  const responses = [
    await navigation(new Request('https://zaibitools.com/api/account/navigation')),
    await auth(post('auth/sign-in/social')),
    await webhook(post('billing/webhook')),
    ...await Promise.all(['monthly', 'annual', 'portal'].map(action =>
      billing(post('billing/' + action), { params: Promise.resolve({ action }) })))
  ];
  for (const response of responses) {
    expect(response.status).toBe(503);
    expect(response.headers.get('cache-control')).toContain('no-store');
    expect(response.headers.has('location')).toBe(false);
    expect(response.headers.has('set-cookie')).toBe(false);
  }
});
