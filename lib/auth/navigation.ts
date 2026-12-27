import type { ToolEntry } from '@/lib/types';
import { toolHref } from '@/lib/data/tools';

export type AccountNavigation = 'unavailable' | 'signed-out' | 'free' | 'pro';

export function isLocalNavigationOrigin(origin: string) {
  return /^http:\/\/localhost:\d{1,5}$/.test(origin);
}

export function navigationFromStatus(status: number): AccountNavigation {
  if (status === 200) return 'pro';
  if (status === 403) return 'free';
  if (status === 401) return 'signed-out';
  return 'unavailable';
}

export function accountNavigationLink(navigation: AccountNavigation) {
  if (navigation === 'unavailable') return null;
  return navigation === 'signed-out'
    ? { href: '/sign-in', label: 'Sign in' }
    : { href: '/account', label: 'My Account' };
}

export function accountToolNavigation(tool: ToolEntry, navigation: AccountNavigation) {
  if (!tool.pro || !['free', 'pro'].includes(navigation)) {
    return { href: toolHref(tool), name: tool.name, actionLabel: tool.actionLabel };
  }
  return {
    href: navigation === 'pro' ? '/account' + toolHref(tool) : '/account',
    name: tool.h1 + ' · Pro',
    actionLabel: navigation === 'pro' ? 'Open ' + tool.h1 : 'View your account'
  };
}
