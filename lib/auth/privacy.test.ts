import { expect, it } from 'vitest';
import { isPublicAnalyticsPath } from './privacy';

it('only permits analytics on public documents and excludes private routes', () => {
  for (const path of ['/', '/pricing', '/privacy', '/about', '/bulk-pdf-generator', '/image-compressor']) {
    expect(isPublicAnalyticsPath(path)).toBe(true);
  }
  for (const path of [null, '', '/account', '/account/', '/account/bulk-image-processor',
    '/account/bulk-pdf-generator', '/sign-in', '/sign-out', '/sign-in/', '/api/auth/callback/google', '/api']) {
    expect(isPublicAnalyticsPath(path)).toBe(false);
  }
});
