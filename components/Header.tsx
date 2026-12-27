'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LayoutGrid, ShieldCheck, UserRound, X } from 'lucide-react';
import { getLiveToolCategories, getToolById } from '@/lib/data/tools';
import { ToolIcon } from './tool/ToolIcon';
import { BrandLogo } from './BrandLogo';
import { useAccountNavigation } from './AccountNavigation';
import { accountNavigationLink, accountToolNavigation } from '@/lib/auth/navigation';

const GROUPS = getLiveToolCategories();
const QUICK_TOOLS = ['image-compressor', 'photo-signature-resizer', 'cnic-photocopy']
  .map(getToolById)
  .filter((tool) => tool !== undefined);

interface HeaderProps {
  onOpenSecurity: () => void;
}

export function Header({ onOpenSecurity }: HeaderProps) {
  const pathname = usePathname();
  const navigation = useAccountNavigation();
  const accountLink = accountNavigationLink(navigation);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const closeMenu = () => setMenuOpen(false);
  const isActive = (href: string) => pathname === href;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-line bg-paper-2/95 shadow-sm backdrop-blur-md">
      <div className="relative mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-5 sm:px-6 lg:px-8">
        <a href="/" onClick={closeMenu} className="flex min-h-11 shrink-0 items-center gap-2" aria-label="Zaibi Tools home">
          <BrandLogo />
        </a>
        <nav aria-label="Quick links" className="hidden items-center gap-1 lg:flex">
          {QUICK_TOOLS.map((tool) => (
            <a key={tool.id} href={accountToolNavigation(tool, navigation).href} aria-current={isActive(accountToolNavigation(tool, navigation).href) ? 'page' : undefined} className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold transition-colors ${isActive(accountToolNavigation(tool, navigation).href) ? 'bg-doc-soft text-doc' : 'text-ink-soft hover:bg-paper-3 hover:text-ink'}`}>
              {accountToolNavigation(tool, navigation).name}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5">
          {accountLink && (
            <a href={accountLink.href} onClick={closeMenu} aria-label={accountLink.label} title={accountLink.label}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl border border-rule px-2.5 text-sm font-semibold text-doc hover:bg-doc-soft">
              <UserRound aria-hidden className="h-5 w-5 shrink-0" />
              <span className="hidden sm:inline">{accountLink.label}</span>
            </a>
          )}
          <button type="button" onClick={onOpenSecurity} aria-label="How we handle files" className="hidden min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-ink-soft transition-colors hover:bg-paper-3 xl:flex">
            <ShieldCheck className="h-4 w-4 text-doc" /> How we handle files
          </button>
          <button ref={menuButtonRef} type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="tools-menu" className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-doc px-3.5 text-sm font-bold text-white transition-colors hover:bg-doc-bright">
            {menuOpen ? <X aria-hidden className="h-4 w-4" /> : <LayoutGrid aria-hidden className="h-4 w-4 text-white" />}
            Tools <ChevronDown aria-hidden className={`hidden h-3.5 w-3.5 transition-transform sm:block ${menuOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <div id="tools-menu" hidden={!menuOpen} className="absolute inset-x-2 top-full mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-line bg-paper-2 p-3 shadow-xl sm:left-auto sm:right-6 sm:w-[min(46rem,calc(100vw-3rem))] sm:p-5 lg:right-8">
          <div className="flex items-center justify-between gap-3 border-b border-line pb-2">
            <p className="font-display text-lg font-bold text-ink">All tools</p>
            <a href="/#tools" onClick={closeMenu} className="flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-doc hover:bg-doc-soft">Browse directory</a>
          </div>
          <nav aria-label="All tools" className="mt-3 grid gap-4 sm:grid-cols-3">
            {GROUPS.map((group) => (
              <div key={group.category} className="min-w-0">
                <p className="px-2 text-xs font-bold uppercase tracking-wider text-doc">{group.label}</p>
                <ul className="mt-1 space-y-0.5">
                  {group.tools.map((tool) => (
                    <li key={tool.id}>
                      <a href={accountToolNavigation(tool, navigation).href} onClick={closeMenu} aria-current={isActive(accountToolNavigation(tool, navigation).href) ? 'page' : undefined} className={`flex min-h-11 items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium leading-snug ${isActive(accountToolNavigation(tool, navigation).href) ? 'bg-doc-soft text-doc' : 'text-ink hover:bg-paper-3'}`}>
                        <ToolIcon name={tool.icon} className="h-4 w-4 shrink-0 text-doc" />
                        {accountToolNavigation(tool, navigation).name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="mt-3 flex flex-wrap justify-between gap-1 border-t border-line pt-2">
            <a href="/" onClick={closeMenu} className="flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-ink-soft hover:bg-paper-3">Home</a>
            <button type="button" onClick={() => { closeMenu(); onOpenSecurity(); }} className="flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-ink-soft hover:bg-paper-3">
              <ShieldCheck className="h-4 w-4 text-doc" /> How we handle files
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
