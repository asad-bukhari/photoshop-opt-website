import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CREATOR } from '@/lib/data/creator';

export function MeetCreator() {
  return (
    <section aria-labelledby="creator-title" className="relative isolate overflow-hidden rounded-2xl border border-line bg-paper-2 p-4 shadow-sm sm:p-6">
      <div aria-hidden className="absolute inset-y-0 left-0 w-1 bg-doc" />
      <div className="flex flex-wrap items-center gap-4 sm:flex-nowrap sm:gap-6">
        <img src={CREATOR.portrait} alt={`Portrait of ${CREATOR.name}`} width={96} height={96} loading="lazy" className="h-16 w-16 shrink-0 rounded-2xl border border-line object-cover sm:h-24 sm:w-24" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-doc">Meet the creator</p>
          <h2 id="creator-title" className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">{CREATOR.name}</h2>
          <p className="mt-1 text-sm font-medium text-ink-soft">{CREATOR.title} · Creator of Zaibi Tools</p>
          <p className="mt-2 hidden max-w-xl text-sm leading-relaxed text-ink-soft sm:block">{CREATOR.tagline}</p>
        </div>
        <Link href={CREATOR.aboutPath} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-doc/35 px-4 text-sm font-semibold text-doc transition-colors hover:bg-doc-soft sm:w-auto">
          About Asad <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
