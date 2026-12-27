'use client';

import { ShieldCheck } from 'lucide-react';
import { ToolIcon } from './tool/ToolIcon';
import { BrandLogo } from './BrandLogo';
import { getNavTools } from '@/lib/data/tools';
import { CREATOR } from '@/lib/data/creator';
import { SUPPORT_EMAIL, SUPPORT_LINK } from '@/lib/data/support';
import { useAccountNavigation } from './AccountNavigation';
import { accountNavigationLink, accountToolNavigation } from '@/lib/auth/navigation';

interface FooterProps {
  onOpenSecurity: () => void;
}

export function Footer({ onOpenSecurity }: FooterProps) {
  const navigation = useAccountNavigation();
  const accountLink = accountNavigationLink(navigation);
  return (
    <footer className="border-t border-line bg-paper-2 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto max-w-7xl px-3 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_2fr_1fr]">
          <div className="space-y-3">
            <a href="/" className="flex min-h-11 items-center gap-2" aria-label="Zaibi Tools home">
              <BrandLogo />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
              Free browser tools for images, photos, PDFs and CNIC or passport sheets. Your files stay on your device.
            </p>
            <p className="text-xs text-ink-soft">Not affiliated with NADRA.</p>
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-ink">Support</p>
              <a href={SUPPORT_LINK} className="inline-flex min-h-11 items-center break-all font-medium text-doc hover:underline">{SUPPORT_EMAIL}</a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">Tools</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-3">
              {getNavTools().map((tool) => (
                <li key={tool.id}>
                  <a
                    href={accountToolNavigation(tool, navigation).href}
                    className="flex min-h-11 items-center gap-2 text-sm leading-snug text-ink-soft transition-colors hover:text-doc"
                  >
                    <ToolIcon name={tool.icon} className="h-4 w-4 shrink-0 text-doc" />
                    {accountToolNavigation(tool, navigation).name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">Site</h2>
            <ul className="mt-2">
              {accountLink && <li><a href={accountLink.href} className="flex min-h-11 items-center font-semibold text-doc hover:underline">{accountLink.label}</a></li>}
              <li>
                <a href="/pricing" className="flex min-h-11 items-center text-sm font-medium text-ink-soft transition-colors hover:text-doc">Pricing</a>
              </li>
              <li>
                <a href="/refund-policy" className="flex min-h-11 items-center text-sm text-ink-soft transition-colors hover:text-doc">Refund Policy</a>
              </li>
              <li>
                <a href={CREATOR.aboutPath} className="flex min-h-11 items-center text-sm font-medium text-ink-soft transition-colors hover:text-doc">About the creator</a>
              </li>
              <li>
                <button
                  onClick={onOpenSecurity}
                  className="flex min-h-11 items-center gap-2 text-left text-sm text-ink-soft transition-colors hover:text-doc"
                >
                  <ShieldCheck className="h-4 w-4 text-doc" />
                  How we handle files
                </button>
              </li>
              <li>
                <a
                  href="/privacy"
                  className="flex min-h-11 items-center text-sm text-ink-soft transition-colors hover:text-doc"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="flex min-h-11 items-center text-sm text-ink-soft transition-colors hover:text-doc"
                >
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-4 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Zaibi Tools. 15 free tools · {navigation === 'pro' ? 'Pro membership active.' : navigation === 'free' ? 'Pro tools require membership.' : 'Pro currently unavailable.'}</p>
          <p>Designed &amp; developed by <a href={CREATOR.aboutPath} className="inline-flex min-h-11 items-center font-semibold text-doc hover:underline">{CREATOR.name}</a>.</p>
          <p>Your selected files are processed in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
