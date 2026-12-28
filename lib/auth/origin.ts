export const productionOrigin = 'https://zaibitools.com';

export function isLocalAuthOrigin(origin: string | undefined) {
  return typeof origin === 'string' && /^http:\/\/localhost:\d{1,5}$/.test(origin) &&
    Number(origin.split(':').at(-1)) > 0 && Number(origin.split(':').at(-1)) <= 65535;
}

export function isAccountOrigin(origin: string) {
  return origin === productionOrigin || isLocalAuthOrigin(origin);
}

export function isClientNavigationOrigin(origin: string, productionNavigationEnabled: boolean) {
  return isLocalAuthOrigin(origin) || (productionNavigationEnabled && origin === productionOrigin);
}

export interface AuthOriginEnv {
  BETTER_AUTH_URL?: string;
  PRODUCTION_AUTH_ENABLED?: string;
  ZAIBI_AUTH_MODE?: string;
}

export function configuredAuthOrigin(env: AuthOriginEnv) {
  if (env.ZAIBI_AUTH_MODE === 'production' || env.PRODUCTION_AUTH_ENABLED === 'true') {
    return env.ZAIBI_AUTH_MODE === 'production' && env.PRODUCTION_AUTH_ENABLED === 'true' && env.BETTER_AUTH_URL === productionOrigin ? productionOrigin : null;
  }
  if (env.ZAIBI_AUTH_MODE !== undefined && env.ZAIBI_AUTH_MODE !== 'local') return null;
  if (env.PRODUCTION_AUTH_ENABLED !== undefined && env.PRODUCTION_AUTH_ENABLED !== 'false') return null;
  return isLocalAuthOrigin(env.BETTER_AUTH_URL) ? env.BETTER_AUTH_URL! : null;
}
