import { afterEach, expect, it, vi } from 'vitest';
import { authConfigured, createAuth } from './server';
import { POST as auth } from '@/app/api/auth/[...all]/route';
import { POST as billing } from '@/app/api/billing/[action]/route';
import { POST as webhook } from '@/app/api/billing/webhook/route';

const { fixture, handler, factory, session } = vi.hoisted(() => {
  const handler = vi.fn(async () => new Response(null, { status: 200 }));
  const session = vi.fn();
  return { fixture: { env: {} as Record<string, unknown> }, handler, session,
    factory: vi.fn(() => ({ handler, api: { getSession: session } })) };
});

vi.mock('server-only', () => ({}));
vi.mock('@opennextjs/cloudflare', () => ({ getCloudflareContext: () => fixture }));
vi.mock('better-auth', () => ({ betterAuth: factory }));

const origin = 'https://zaibitools.com';
const config = {
  DB: {},
  ZAIBI_AUTH_MODE: 'production',
  BETTER_AUTH_URL: origin,
  BETTER_AUTH_SECRET: 'x'.repeat(32),
  GOOGLE_CLIENT_ID: 'fixture-client',
  GOOGLE_CLIENT_SECRET: 'fixture-secret',
  PRODUCTION_AUTH_ENABLED: 'true'
};

afterEach(() => {
  fixture.env = {};
  vi.clearAllMocks();
});

it('requires D1 and every auth setting plus explicit production opt-in', () => {
  for (const field of Object.keys(config)) {
    fixture.env = { ...config, [field]: undefined };
    expect(authConfigured()).toBe(false);
    expect(createAuth()).toBeNull();
  }
  fixture.env = config;
  expect(authConfigured(origin)).toBe(true);
  expect(authConfigured('https://other.example.test')).toBe(false);
  expect(createAuth()?.origin).toBe(origin);
  expect(factory).toHaveBeenLastCalledWith(expect.objectContaining({
    baseURL: origin,
    trustedOrigins: [origin],
    advanced: { useSecureCookies: true, defaultCookieAttributes: { httpOnly: true, sameSite: 'lax' } }
  }));
});

it('rejects mismatched request and POST origins before calling the provider', async () => {
  fixture.env = config;
  for (const request of [
    new Request('https://alternate.example.test/api/auth/sign-in/social', { method: 'POST', headers: { origin } }),
    new Request(origin + '/api/auth/sign-in/social', { method: 'POST', headers: { origin: 'https://alternate.example.test' } })
  ]) expect((await auth(request)).status).toBe(403);
  expect(handler).not.toHaveBeenCalled();
  const valid = new Request(origin + '/api/auth/sign-in/social', { method: 'POST', headers: { origin } });
  const response = await auth(valid);
  expect(response.status).toBe(200);
  expect(response.headers.get('referrer-policy')).toBe('no-referrer');
  expect(handler).toHaveBeenCalledTimes(1);
});

it('fails closed before session lookup or webhook parsing if sandbox secrets are copied to production', async () => {
  fixture.env = {
    ...config,
    PADDLE_SANDBOX_API_KEY: 'pdl_sdbx_fixture',
    PADDLE_SANDBOX_WEBHOOK_SECRET: 'fixture',
    PADDLE_SANDBOX_CHECKOUT_URL: 'https://sandbox-pay.paddle.io/hsc_fixture',
    PADDLE_MONTHLY_PRICE_ID: 'pri_month',
    PADDLE_ANNUAL_PRICE_ID: 'pri_year'
  };
  const post = (path: string) => new Request(origin + path, { method: 'POST', headers: { origin } });
  for (const action of ['monthly', 'annual', 'portal']) {
    expect((await billing(post('/api/billing/' + action), { params: Promise.resolve({ action }) })).status).toBe(503);
  }
  expect((await webhook(post('/api/billing/webhook'))).status).toBe(503);
  expect(session).not.toHaveBeenCalled();
  fixture.env = { ...fixture.env, BETTER_AUTH_URL: 'http://localhost:3000', PRODUCTION_AUTH_ENABLED: undefined };
  expect((await webhook(post('/api/billing/webhook'))).status).toBe(503);
});
