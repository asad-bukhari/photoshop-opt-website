'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { navigationFromStatus, type AccountNavigation } from '@/lib/auth/navigation';
import { isClientNavigationOrigin } from '@/lib/auth/origin';

const NavigationContext = createContext<AccountNavigation>('unavailable');

export function useAccountNavigation() {
  return useContext(NavigationContext);
}

export function AccountNavigationProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [navigation, setNavigation] = useState<AccountNavigation>('unavailable');

  useEffect(() => {
    if (!isClientNavigationOrigin(window.location.origin, process.env.NEXT_PUBLIC_PRODUCTION_AUTH_NAVIGATION === 'true')) return;
    let latest: AbortController | undefined;
    const refresh = async () => {
      latest?.abort();
      const request = new AbortController();
      latest = request;
      try {
        const response = await fetch('/api/account/navigation', {
          credentials: 'same-origin',
          cache: 'no-store',
          signal: request.signal
        });
        if (!request.signal.aborted) setNavigation(navigationFromStatus(response.status));
      } catch {
        if (!request.signal.aborted) setNavigation('unavailable');
      }
    };
    const onVisible = () => { if (document.visibilityState === 'visible') void refresh(); };
    const onPageShow = (event: PageTransitionEvent) => { if (event.persisted) void refresh(); };
    void refresh();
    window.addEventListener('pageshow', onPageShow);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      latest?.abort();
      window.removeEventListener('pageshow', onPageShow);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [pathname]);

  return <NavigationContext.Provider value={navigation}>{children}</NavigationContext.Provider>;
}

export function ProGuideStatus() {
  const navigation = useAccountNavigation();
  const status = navigation === 'pro' ? 'Pro membership active'
    : navigation === 'free' ? 'Pro membership required'
    : navigation === 'signed-out' ? 'Pro preview'
    : 'Pro currently unavailable';
  return <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold">{status}</p>;
}

export function ProGuideAction({ slug }: { slug: 'bulk-image-processor' | 'bulk-pdf-generator' }) {
  const navigation = useAccountNavigation();
  if (navigation === 'unavailable') {
    return <p className="text-sm text-ink-soft">This is a feature preview. Sign-in and checkout are disabled.</p>;
  }
  const href = navigation === 'pro' ? '/account/' + slug : navigation === 'free' ? '/account' : '/sign-in';
  const label = navigation === 'pro' ? 'Open workspace' : navigation === 'free' ? 'View your account' : 'Sign in to your account';
  return <a className="inline-flex min-h-12 items-center rounded-xl bg-doc px-5 py-3 font-bold text-white hover:bg-doc-bright" href={href}>{label}</a>;
}
