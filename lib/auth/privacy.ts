export function isPublicAnalyticsPath(pathname: string | null) {
  if (!pathname || !pathname.startsWith('/')) return false;
  const path = pathname.replace(/\/+$/, '') || '/';
  return !['/account', '/sign-in', '/sign-out', '/api'].some(prefix => path === prefix || path.startsWith(prefix + '/'));
}
