import { configuredAuthOrigin, isLocalAuthOrigin, type AuthOriginEnv } from '@/lib/auth/origin';

export interface BillingEnv extends AuthOriginEnv {
  PADDLE_SANDBOX_API_KEY?: string;
  PADDLE_SANDBOX_WEBHOOK_SECRET?: string;
  PADDLE_SANDBOX_CHECKOUT_URL?: string;
  PADDLE_MONTHLY_PRICE_ID?: string;
  PADDLE_ANNUAL_PRICE_ID?: string;
  PADDLE_MONTHLY_CENTS?: string;
  PADDLE_ANNUAL_CENTS?: string;
}

export function plans(env: BillingEnv) {
  return {
    monthly: { id: env.PADDLE_MONTHLY_PRICE_ID, cents: Number(env.PADDLE_MONTHLY_CENTS ?? 799), interval: 'month' },
    annual: { id: env.PADDLE_ANNUAL_PRICE_ID, cents: Number(env.PADDLE_ANNUAL_CENTS ?? 5900), interval: 'year' }
  };
}

export function sandbox(env: BillingEnv) {
  if (!isLocalAuthOrigin(configuredAuthOrigin(env) ?? undefined)) return null;
  const { PADDLE_SANDBOX_API_KEY: key, PADDLE_SANDBOX_CHECKOUT_URL: url,
    PADDLE_SANDBOX_WEBHOOK_SECRET: secret } = env;
  const { monthly, annual } = plans(env);
  if (!key?.startsWith('pdl_sdbx_') || !secret || !url ||
    !/^https:\/\/(?:sandbox-pay|pay-sandbox|[a-z0-9-]+\.sandbox)\.paddle\.io\/(?:checkout\/)?hsc_[\w-]+$/.test(url) ||
    !monthly.id || !annual.id || monthly.id === annual.id ||
    ![monthly, annual].every(p => /^pri_[a-z0-9]+$/.test(p.id ?? '') && Number.isSafeInteger(p.cents) && p.cents > 0)) return null;
  return { key, url, secret, prices: [monthly.id, annual.id] };
}
