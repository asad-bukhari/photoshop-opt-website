import type { Metadata } from 'next';
import { ArrowRight, Code2, Github, Linkedin, Layers3, ShieldCheck, Sparkles } from 'lucide-react';
import { CREATOR } from '@/lib/data/creator';
import { SUPPORT_EMAIL, SUPPORT_LINK } from '@/lib/data/support';
import { getNavTools } from '@/lib/data/tools';

export const metadata: Metadata = {
  title: 'About Asad Bukhari — Creator of Zaibi Tools',
  description: 'Meet Asad Bukhari, full stack developer and creator of Zaibi Tools, a free browser-based workspace for images, PDFs and documents.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'Asad Bukhari — Creator of Zaibi Tools',
    description: 'Full stack developer building practical web software and tools.',
    url: '/about',
    images: [{ url: CREATOR.portrait, width: 768, height: 768, alt: CREATOR.name }]
  }
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: 'https://zaibitools.com/about',
  mainEntity: {
    '@type': 'Person',
    name: CREATOR.name,
    jobTitle: CREATOR.title,
    image: `https://zaibitools.com${CREATOR.portrait}`,
    url: 'https://zaibitools.com/about',
    sameAs: [CREATOR.github, CREATOR.linkedin]
  }
};

const focusAreas = [
  { icon: Code2, title: 'Full-stack development', detail: 'Practical software using Python, FastAPI, Docker and modern JavaScript.' },
  { icon: Layers3, title: 'Useful web tools', detail: 'Browser-based utilities that make routine image and document tasks simpler.' },
  { icon: Sparkles, title: 'AI and automation', detail: 'Exploring new ways to build useful, intelligent workflows and integrations.' }
] as const;

export default function AboutPage() {
  return (
    <div className="space-y-6 sm:space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-ink-soft">
        <a href="/" className="font-medium text-doc hover:underline">Home</a>
        <span aria-hidden>/</span><span aria-current="page">About</span>
      </nav>
      <section aria-labelledby="about-title" className="relative isolate overflow-hidden rounded-[1.6rem] border border-line bg-paper-2 shadow-sm sm:rounded-[2rem]">
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-24 brand-hero sm:inset-x-auto sm:inset-y-0 sm:left-0 sm:h-auto sm:w-[34%]" />
        <div className="grid items-center gap-6 p-5 pt-8 sm:grid-cols-[0.8fr_1.2fr] sm:gap-8 sm:p-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
          <img src={CREATOR.portrait} alt={`Portrait of ${CREATOR.name}`} width={768} height={768} fetchPriority="high" className="mx-auto aspect-square w-44 rounded-[1.4rem] border-4 border-paper-2 object-cover shadow-xl sm:w-full sm:max-w-[23rem]" />
          <div className="min-w-0 text-center sm:text-left">
            <p className="inline-flex rounded-full bg-doc-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-doc">Creator of Zaibi Tools</p>
            <h1 id="about-title" className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-ink lg:text-6xl">{CREATOR.name}</h1>
            <p className="mt-1 text-lg font-semibold text-doc">{CREATOR.title}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">{CREATOR.tagline} I work with Python, FastAPI, Docker and modern JavaScript to create useful applications and streamlined workflows.</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">Zaibi Tools is my project for making everyday image, photo and PDF tasks easier, with a particular focus on browser-only file processing and a clean, mobile-friendly experience.</p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <a href={CREATOR.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-white hover:bg-brand-navy">
                <Github aria-hidden className="h-5 w-5" /> GitHub
              </a>
              <a href={CREATOR.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-doc px-5 text-sm font-semibold text-white hover:bg-doc-bright">
                <Linkedin aria-hidden className="h-5 w-5" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="focus-title" className="space-y-4">
        <h2 id="focus-title" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">What I build</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {focusAreas.map(({ icon: Icon, title, detail }) => (
            <article key={title} className="rounded-2xl border border-line bg-paper-2 p-5 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-doc-soft text-doc"><Icon aria-hidden className="h-6 w-6" /></span>
              <h3 className="mt-3 font-display text-lg font-bold text-ink">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="project-title" className="grid gap-5 rounded-2xl border border-line bg-paper-2 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-doc">Featured project</p>
          <h2 id="project-title" className="mt-2 font-display text-2xl font-bold text-ink">Zaibi Tools</h2>
          <p className="mt-2 max-w-2xl text-ink-soft">{getNavTools().filter(tool => !tool.pro).length} practical utilities for photographs, PDFs, signatures and print-ready documents. These free tools process files in your browser without an account. Optional Google sign-in is separate from the free tools. The two Pro workspaces are currently unavailable.</p>
          <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-doc"><ShieldCheck aria-hidden className="h-4 w-4" /> Files stay on your device</span>
        </div>
        <a href="/#tools" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-doc px-5 text-sm font-semibold text-white hover:bg-doc-bright">Explore the tools <ArrowRight aria-hidden className="h-4 w-4" /></a>
      </section>
      <section aria-labelledby="support-title" className="rounded-2xl border border-line bg-paper-2 p-5 sm:p-7">
        <h2 id="support-title" className="font-display text-2xl font-bold text-ink">Contact Zaibi Tools</h2>
        <p className="mt-2 text-ink-soft">Questions or feedback? Contact our support email. Please do not attach sensitive documents or payment details.</p>
        <a href={SUPPORT_LINK} className="inline-flex min-h-11 items-center break-all font-semibold text-doc hover:underline">{SUPPORT_EMAIL}</a>
      </section>
    </div>
  );
}
