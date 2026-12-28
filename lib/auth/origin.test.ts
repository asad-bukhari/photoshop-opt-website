import { expect, it } from 'vitest';
import { configuredAuthOrigin, isAccountOrigin, isClientNavigationOrigin, productionOrigin } from './origin';

it('requires an exact production origin and explicit opt-in', () => {
  expect(configuredAuthOrigin({})).toBeNull();
  expect(configuredAuthOrigin({ BETTER_AUTH_URL: productionOrigin })).toBeNull();
  expect(configuredAuthOrigin({ BETTER_AUTH_URL: productionOrigin, PRODUCTION_AUTH_ENABLED: 'false' })).toBeNull();
  expect(configuredAuthOrigin({ BETTER_AUTH_URL: productionOrigin, PRODUCTION_AUTH_ENABLED: 'true' })).toBeNull();
  expect(configuredAuthOrigin({ BETTER_AUTH_URL: productionOrigin, PRODUCTION_AUTH_ENABLED: 'true', ZAIBI_AUTH_MODE: 'production' })).toBe(productionOrigin);
  expect(configuredAuthOrigin({ BETTER_AUTH_URL: 'http://localhost:3000', ZAIBI_AUTH_MODE: 'production', PRODUCTION_AUTH_ENABLED: 'false' })).toBeNull();
  for (const BETTER_AUTH_URL of [
    'http://zaibitools.com', 'https://www.zaibitools.com', 'https://zaibitools.com/',
    'https://zaibitools.com.evil.test', 'https://optipack-portal.workers.dev',
    'http://localhost:3000'
  ]) expect(configuredAuthOrigin({ BETTER_AUTH_URL, PRODUCTION_AUTH_ENABLED: 'true', ZAIBI_AUTH_MODE: 'production' })).toBeNull();
  expect(configuredAuthOrigin({ BETTER_AUTH_URL: productionOrigin, PRODUCTION_AUTH_ENABLED: 'TRUE' })).toBeNull();
});

it('keeps local auth working only on valid localhost ports', () => {
  expect(configuredAuthOrigin({ BETTER_AUTH_URL: 'http://localhost:3000' })).toBe('http://localhost:3000');
  expect(configuredAuthOrigin({ BETTER_AUTH_URL: 'http://localhost:8787', PRODUCTION_AUTH_ENABLED: 'false' })).toBe('http://localhost:8787');
  for (const origin of ['http://localhost:0', 'http://localhost:65536', 'http://localhost:3000/path', 'http://127.0.0.1:3000', 'https://localhost:3000', 'http://localhost.evil.test:3000']) {
    expect(isAccountOrigin(origin)).toBe(false);
    expect(configuredAuthOrigin({ BETTER_AUTH_URL: origin })).toBeNull();
  }
});

it('does not poll account status from the public browser until navigation is explicitly enabled', () => {
  expect(isClientNavigationOrigin(productionOrigin, false)).toBe(false);
  expect(isClientNavigationOrigin(productionOrigin, true)).toBe(true);
  expect(isClientNavigationOrigin('http://localhost:3000', false)).toBe(true);
  expect(isClientNavigationOrigin('https://zaibitools.com.evil.test', true)).toBe(false);
});
