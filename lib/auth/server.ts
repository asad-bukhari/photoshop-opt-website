import 'server-only';

import { betterAuth, type D1Database } from 'better-auth';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { headers } from 'next/headers';
import { checkAccess, proQuery } from './access';
import { configuredAuthOrigin, productionOrigin } from './origin';

declare global {
  interface CloudflareEnv {
    DB: D1Database;
    BETTER_AUTH_URL?: string;
    PRODUCTION_AUTH_ENABLED?: string;
    ZAIBI_AUTH_MODE?: string;
    BETTER_AUTH_SECRET?: string;
    GOOGLE_CLIENT_ID?: string;
    GOOGLE_CLIENT_SECRET?: string;
  }
}

function config() {
  const { DB, BETTER_AUTH_SECRET: secret,
    GOOGLE_CLIENT_ID: clientId, GOOGLE_CLIENT_SECRET: clientSecret } = getCloudflareContext().env;
  const origin = configuredAuthOrigin(getCloudflareContext().env);
  if (!DB || !secret || secret.length < 32 || !clientId || !clientSecret || !origin) return null;
  return { DB, origin, secret, clientId, clientSecret };
}

export function authConfigured(requestOrigin?: string) {
  const settings = config();
  return Boolean(settings && (requestOrigin === undefined || requestOrigin === settings.origin));
}

export function createAuth() {
  const settings = config();
  if (!settings) return null;
  const { DB, origin, secret, clientId, clientSecret } = settings;
  const auth = betterAuth({
    database: DB,
    baseURL: origin,
    secret,
    trustedOrigins: [origin],
    onAPIError: { errorURL: origin + '/sign-in' },
    socialProviders: { google: { clientId, clientSecret } },
    account: { storeAccountCookie: false, encryptOAuthTokens: true },
    advanced: {
      useSecureCookies: origin.startsWith('https:'),
      defaultCookieAttributes: { httpOnly: true, sameSite: 'lax' }
    },
    logger: { disabled: true }
  });
  return { auth, DB, origin };
}

export async function getProAccess(options: { disableRefresh?: boolean } = {}) {
  const requestHeaders = await headers();
  if (!requestHeaders.has('cookie')) return { status: 401 } as const;
  const context = createAuth();
  if (!context) return { status: 401 } as const;
  if (context.origin === productionOrigin && requestHeaders.get('host') !== new URL(context.origin).host) return { status: 401 } as const;
  const { auth, DB } = context;
  return checkAccess(async () => {
    const session = await auth.api.getSession({ headers: requestHeaders, query: { disableRefresh: options.disableRefresh } });
    return session?.user ?? null;
  }, async id => {
    const { results } = await DB.prepare(proQuery).bind(id, Date.now()).all<{ allowed: number }>();
    return results[0]?.allowed === 1;
  });
}
