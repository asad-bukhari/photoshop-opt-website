'use client';

import { useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { getLiveToolCategories } from '@/lib/data/tools';
import type { ToolCategory } from '@/lib/types';
import { ToolIcon } from './tool/ToolIcon';
import { useAccountNavigation } from './AccountNavigation';
import { accountToolNavigation } from '@/lib/auth/navigation';

const TASK_TERMS: Record<string, string> = {
  'image-compressor': 'reduce photo size smaller kb too large',
  'increase-image-size': 'increase photo kb bigger too small',
  'jpg-to-pdf': 'make a pdf from photos',
  'photo-signature-resizer': 'resize photo change dimensions',
  'cnic-photocopy': 'print cnic copy id card',
  'gps-photo-stamp': 'add gps stamp date watermark'
};

const GROUPS = getLiveToolCategories();
const NEW_TOOLS = new Set(['gps-photo-stamp', 'fpsc-photo-maker', 'increase-image-size', 'signature-background-remover']);
const CATEGORY_STYLE: Record<ToolCategory, string> = {
  photos: 'bg-photo-soft text-doc',
  pdf: 'bg-pdf-soft text-pdf-accent',
  print: 'bg-print-soft text-print-accent'
};

export function ToolDirectory() {
  const navigation = useAccountNavigation();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ToolCategory | 'all'>('all');
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const groups = GROUPS
    .filter((group) => category === 'all' || category === group.category)
    .map((group) => ({
      ...group,
      tools: group.tools.filter((tool) => {
        const haystack = [group.label, TASK_TERMS[tool.id], accountToolNavigation(tool, navigation).name, tool.h1, tool.description, ...tool.keywords, ...tool.features].join(' ').toLowerCase();
        return terms.every((term) => haystack.includes(term));
      })
    }))
    .filter((group) => group.tools.length > 0);
  const count = groups.reduce((total, group) => total + group.tools.length, 0);

  return (
    <section id="tools" aria-labelledby="tools-title" className="scroll-mt-20 space-y-4 sm:space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 id="tools-title" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Find a tool</h2>
        </div>
        <p className="text-sm text-ink-soft" role="status">{count} {count === 1 ? 'tool' : 'tools'} available</p>
      </div>
      <div className="space-y-3 rounded-2xl border border-line bg-paper-2 p-3 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-4 sm:space-y-0 sm:p-4">
        <div className="relative min-w-0 sm:flex-1">
          <label htmlFor="tool-search" className="sr-only">Search tools</label>
          <Search aria-hidden className="pointer-events-none absolute left-3 top-3.5 h-5 w-5 text-doc" />
          <input
            id="tool-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by task, e.g. 20KB or PDF"
            className="min-h-12 w-full rounded-xl border border-line bg-paper px-10 text-base text-ink placeholder:text-ink-soft focus:border-doc focus:outline-none focus:ring-2 focus:ring-doc/25"
          />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-xl text-ink-soft hover:text-doc">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5" aria-label="Filter tools by category">
          {[{ category: 'all' as const, label: 'All' }, ...GROUPS].map((group) => (
            <button
              key={group.category}
              type="button"
              aria-pressed={category === group.category}
              onClick={() => setCategory(group.category)}
              className={`min-h-11 rounded-lg px-3 text-sm font-semibold transition-colors ${category === group.category ? 'bg-doc text-white' : 'bg-paper-3 text-ink-soft hover:bg-doc-soft hover:text-doc'}`}
            >
              {group.label}
            </button>
          ))}
        </div>
      </div>
      {groups.map((group) => (
        <div key={group.category} className="space-y-3">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink-soft">
            {group.label}
            <span className="h-px flex-1 bg-line" />
          </h3>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4">
            {group.tools.map((tool) => (
              <article key={tool.id} className="group relative flex min-w-0 flex-col rounded-2xl border border-line bg-paper-2 p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-doc/55 hover:shadow-md sm:p-5">
                <a href={accountToolNavigation(tool, navigation).href} className="flex min-w-0 flex-1 flex-col gap-3 rounded-lg after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-3 focus-visible:after:outline-doc">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.9rem] sm:h-12 sm:w-12 ${CATEGORY_STYLE[group.category]}`}>
                    <ToolIcon name={tool.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[0.95rem] font-bold leading-snug text-ink sm:text-lg">{accountToolNavigation(tool, navigation).name}</span>
                    {NEW_TOOLS.has(tool.id) && <span className="mt-1 inline-block rounded-md bg-doc-soft px-2 py-0.5 text-xs font-bold text-doc">New</span>}
                    <span className="sr-only sm:not-sr-only sm:mt-1 sm:block sm:text-sm sm:leading-relaxed sm:text-ink-soft">{tool.description}</span>
                    <span className="sr-only sm:not-sr-only sm:mt-3 sm:block sm:text-xs sm:font-medium sm:text-doc">{tool.features.join(' · ')}</span>
                    <span className="sr-only">{tool.h1}. {accountToolNavigation(tool, navigation).actionLabel}</span>
                  </span>
                  <span aria-hidden className="absolute right-3.5 top-4 rounded-full bg-paper p-1.5 text-ink-soft transition-colors group-hover:bg-doc-soft group-hover:text-doc sm:right-5 sm:top-5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </article>
            ))}
          </div>
        </div>
      ))}
      {count === 0 && (
        <div className="rounded-2xl border border-dashed border-line bg-paper-2 p-8 text-center">
          <p className="font-display text-lg font-bold text-ink">No matching tools</p>
          <p className="mt-1 text-sm text-ink-soft">Try a different term or choose another category.</p>
          <button type="button" onClick={() => { setQuery(''); setCategory('all'); }} className="mt-4 min-h-11 rounded-lg bg-doc px-4 text-sm font-semibold text-white">Show all tools</button>
        </div>
      )}
    </section>
  );
}
