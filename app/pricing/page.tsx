import type { Metadata } from 'next';
import { ArrowRight, Check, Files, Images, ShieldCheck } from 'lucide-react';
import { plans } from '@/lib/billing/config';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Explore 15 free browser tools and planned Zaibi Tools Pro monthly and annual pricing. Pro subscriptions are not yet available.',
  alternates: { canonical: '/pricing' }
};

const { monthly, annual } = plans({});
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const price = (cents: number) => usd.format(cents / 100);

const features = [
  {
    icon: Images,
    title: 'Bulk Image Processor',
    href: '/bulk-image-processor',
    detail: 'Resize, compress, convert, watermark and rename up to 50 images per batch. Reuse settings and export qualifying results in a ZIP.'
  },
  {
    icon: Files,
    title: 'Bulk PDF Generator',
    href: '/bulk-pdf-generator',
    detail: 'Fill a PDF template from up to 100 CSV rows, preview mapped fields or positioned text, and export individual PDFs, a ZIP or a combined PDF. Single-line Western text; template and export limits apply.'
  }
] as const;

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 sm:space-y-8">
      <header className="rounded-2xl border border-line bg-paper-2 p-5 shadow-sm sm:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-doc">Plans and pricing</p>
        <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-ink sm:text-5xl">Start free. Go Pro for repeat work.</h1>
        <p className="mt-3 max-w-2xl text-ink-soft">Zaibi Tools is a browser-based workspace for images and documents. The 15 free tools are available now. One planned Pro membership will include both advanced batch workspaces.</p>
        <div className="mt-4 rounded-xl border border-gold bg-gold-soft p-4 text-sm leading-relaxed text-ink">
          <strong className="block text-gold">Pro is not available yet.</strong> Pricing below describes the planned launch. An optional free Google account does not unlock Pro. Subscriptions and checkout are disabled; no payment can be made today.
        </div>
      </header>
      <section aria-label="Compare plans" className="grid gap-4 md:grid-cols-3">
        <article className="flex flex-col gap-4 rounded-2xl border border-line bg-paper-2 p-5 shadow-sm sm:p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-doc">Available now</p>
            <h2 className="mt-2 font-display text-xl font-bold text-ink">Free</h2>
            <p className="mt-4 font-display text-4xl font-black text-ink">$0</p>
            <p className="mt-1 text-sm text-ink-soft">No account required; no payment</p>
          </div>
          <ul className="space-y-3 text-sm text-ink-soft">
            {['15 free browser tools', 'Image compression, conversion and resizing', 'PDF tools, scans and print sheets', 'Files processed on your device'].map(item => (
              <li key={item} className="flex gap-2"><Check aria-hidden className="h-5 w-5 shrink-0 text-doc" />{item}</li>
            ))}
          </ul>
          <a href="/#tools" className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-doc px-4 text-sm font-bold text-white hover:bg-doc-bright">Explore free tools <ArrowRight aria-hidden className="h-4 w-4" /></a>
        </article>
        {[{ name: 'Pro monthly', amount: price(monthly.cents), period: 'month' }, { name: 'Pro annual', amount: price(annual.cents), period: 'year' }].map(plan => (
          <article key={plan.period} className="flex flex-col gap-4 rounded-2xl border border-rule bg-paper-2 p-5 shadow-sm sm:p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gold">Planned</p>
              <h2 className="mt-2 font-display text-xl font-bold text-ink">{plan.name}</h2>
              <p className="mt-4 flex flex-wrap items-baseline gap-1"><span className="font-display text-4xl font-black tracking-tight text-ink">{plan.amount}</span><span className="text-sm text-ink-soft">USD / {plan.period}</span></p>
              <p className="mt-1 text-sm text-ink-soft">Planned recurring billing</p>
            </div>
            <ul className="space-y-3 text-sm text-ink-soft">
              {['Both Pro batch workspaces', 'Bulk Image Processor', 'Bulk PDF Generator', 'On-device file processing'].map(item => (
                <li key={item} className="flex gap-2"><Check aria-hidden className="h-5 w-5 shrink-0 text-doc" />{item}</li>
              ))}
            </ul>
            <p className="mt-auto flex min-h-12 items-center justify-center rounded-xl border border-line bg-paper px-4 text-center text-sm font-semibold text-ink-soft">Not available to purchase</p>
          </article>
        ))}
      </section>
      <section aria-labelledby="pro-features" className="space-y-3">
        <h2 id="pro-features" className="font-display text-2xl font-bold text-ink">What Pro is planned to include</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, detail, href }) => (
            <article key={href} className="rounded-2xl border border-line bg-paper-2 p-5 shadow-sm">
              <Icon aria-hidden className="h-7 w-7 text-doc" />
              <h3 className="mt-3 font-display text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{detail}</p>
              <a href={href} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-doc hover:underline">Read the feature preview <ArrowRight aria-hidden className="h-4 w-4" /></a>
            </article>
          ))}
        </div>
      </section>
      <section className="rounded-2xl border border-line bg-paper-2 p-5 text-sm leading-relaxed text-ink-soft sm:p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink"><ShieldCheck aria-hidden className="h-5 w-5 text-doc" /> Payments and privacy</h2>
        <p className="mt-2">When Pro launches, the intended billing provider is Paddle. The final price, taxes, currency and renewal terms will be shown before a paid order is placed. No payment details are collected here today. The planned Pro workspaces process the files you select in your browser.</p>
        <nav aria-label="Purchase information" className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
          <a className="inline-flex min-h-11 items-center font-semibold text-doc hover:underline" href="/terms">Terms of Use</a>
          <a className="inline-flex min-h-11 items-center font-semibold text-doc hover:underline" href="/privacy">Privacy Policy</a>
          <a className="inline-flex min-h-11 items-center font-semibold text-doc hover:underline" href="/refund-policy">Refund Policy</a>
        </nav>
      </section>
    </div>
  );
}