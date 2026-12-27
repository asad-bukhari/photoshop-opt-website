import { ArrowRight, ShieldCheck, Image, Signature, Printer, Layers3, FileImage, ImagePlus, MapPin } from 'lucide-react';
import { FaqList } from './FaqList';
import { ToolDirectory } from './ToolDirectory';
import { MeetCreator } from './MeetCreator';
import { FAQ_ITEMS } from '@/lib/data/initialData';
import { getToolById, toolHref } from '@/lib/data/tools';

const POPULAR_TASKS = [
  { href: '/fpsc-photo-maker', label: 'Prepare FPSC photo under 30KB' },
  { href: '/increase-image-size', label: 'Increase image size to 20KB' },
  { href: '/signature-background-remover', label: 'Remove signature background' },
  { href: '/compress-image-to-20kb', label: 'Compress an image to 20KB' },
  { href: '/compress-image-to-50kb', label: 'Compress an image to 50KB' },
  { href: '/compress-image-to-100kb', label: 'Compress an image to 100KB' },
  { href: '/image-converter', label: 'Convert PNG to JPG' },
  { href: '/crop-rotate-image', label: 'Crop and rotate an image' },
  { href: '/jpg-to-pdf', label: 'Convert JPG to PDF' },
  { href: '/merge-pdf', label: 'Merge PDF files' },
  { href: '/photo-to-scanned-pdf', label: 'Scan a document to PDF' },
  { href: '/pdf-to-jpg', label: 'Convert PDF pages to JPG' },
  { href: '/split-pdf', label: 'Split PDF pages' },
  { href: '/passport-photo-maker', label: 'Make a passport photo sheet' },
  { href: '/photo-signature-resizer', label: 'Resize a photo to 300x400' },
  { href: '/photo-signature-resizer', label: 'Resize a signature to 200x230' },
  { href: '/cnic-photocopy#how-to-print-cnic', label: 'Print CNIC front and back on A4' },
  { href: '/cnic-photocopy#cnic-pdf', label: 'Make a CNIC photocopy PDF' },
  { href: '/image-compressor#convert-formats', label: 'Convert PNG to WebP' }
] as const;

const STEPS = [
  'Choose a tool.',
  'Add your files. The tool reads them in your browser.',
  'Download the result, or print the CNIC sheet at 100% scale.'
] as const;

export function HomeHub() {
  const shortcuts = [
    { id: 'compress-image-to-20kb', label: 'Reduce to 20 KB', detail: 'Reduce to 20 KB', icon: Image, accent: 'bg-photo-soft text-doc' },
    { id: 'photo-signature-resizer', label: 'Resize photo', detail: 'Resize photo or signature', icon: Signature, accent: 'bg-print-soft text-print-accent' },
    { id: 'cnic-photocopy', label: 'Print CNIC', detail: 'Print CNIC front and back', icon: Printer, accent: 'bg-pdf-soft text-pdf-accent' },
    { id: 'increase-image-size', label: 'Increase KB', detail: 'Increase KB for a small photo', icon: ImagePlus, accent: 'bg-photo-soft text-doc' },
    { id: 'jpg-to-pdf', label: 'Make a PDF', detail: 'Make a PDF from photos', icon: FileImage, accent: 'bg-pdf-soft text-pdf-accent' },
    { id: 'gps-photo-stamp', label: 'Add GPS stamp', detail: 'Add GPS stamp to a photo', icon: MapPin, accent: 'bg-print-soft text-print-accent' }
  ];

  return (
    <div className="space-y-6 sm:space-y-10">
      <section aria-labelledby="home-title" className="relative isolate overflow-hidden rounded-[1.6rem] brand-hero text-white sm:rounded-[2rem]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 brand-grid opacity-60" />
        <div className="grid gap-6 p-4 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-10 lg:p-10">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-ice">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/12"><Layers3 aria-hidden className="h-4 w-4" /></span>
              Your browser workspace
            </p>
            <h1 id="home-title" className="mt-2 max-w-3xl font-display text-[1.65rem] font-bold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[3.4rem]">
              Images, PDFs &amp; documents. <span className="text-brand-ice">Made simple.</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-brand-ice sm:text-base">
              Compress images, resize photos and make PDFs, right in your browser.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-white sm:text-sm">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck aria-hidden className="h-4 w-4 text-white" /> Files stay on your device</span>
              <span className="inline-flex items-center rounded-full border border-white/20 px-2.5 py-1">Free to use</span><a href="/pricing" className="inline-flex min-h-11 items-center gap-1 font-semibold text-white underline underline-offset-2">View planned Pro pricing <ArrowRight aria-hidden className="h-4 w-4" /></a>
            </div>
          </div>
          <div className="hidden rounded-2xl border border-white/20 bg-white/10 p-5 lg:block">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-ice">Start with a popular task</p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {shortcuts.map((shortcut) => {
                const tool = getToolById(shortcut.id);
                if (!tool) return null;
                const Icon = shortcut.icon;
                return <a key={tool.id} href={toolHref(tool)} className="flex min-h-16 items-center gap-2 rounded-xl bg-paper-2 px-3 py-2.5 text-ink transition-colors hover:bg-paper">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${shortcut.accent}`}><Icon aria-hidden className="h-5 w-5" /></span>
                  <span className="min-w-0 flex-1"><span className="block font-bold">{shortcut.label}</span><span className="sr-only">{shortcut.detail}</span></span>
                  <ArrowRight aria-hidden className="hidden h-4 w-4 shrink-0 text-doc xl:block" />
                </a>;
              })}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Popular tools" className="space-y-2 lg:hidden">
        <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">What do you need to do?</p>
        <div className="grid grid-cols-3 gap-2">
          {shortcuts.map((shortcut) => {
            const tool = getToolById(shortcut.id);
            if (!tool) return null;
            const Icon = shortcut.icon;
            return <a key={tool.id} href={toolHref(tool)} className="flex min-h-[5.5rem] min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-line bg-paper-2 p-2 text-center shadow-sm transition-colors hover:border-doc" aria-label={shortcut.detail}>
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${shortcut.accent}`}><Icon aria-hidden className="h-5 w-5" /></span>
              <span className="text-xs font-bold leading-tight text-ink">{shortcut.label}</span>
            </a>;
          })}
        </div>
      </section>

      <ToolDirectory />

      <details className="tool-options">
        <summary>More popular tasks</summary>
        <section aria-labelledby="tasks-title" className="space-y-4">
          <h2 id="tasks-title" className="font-display text-2xl font-bold tracking-tight text-ink">
            Popular tasks
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_TASKS.map((task) => (
              <li key={`${task.href}-${task.label}`}>
                <a
                  href={task.href}
                  className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-line bg-paper-2 px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-doc/40 hover:text-doc"
                >
                  {task.label}
                  <ArrowRight className="h-4 w-4 flex-shrink-0 text-doc" />
                </a>
              </li>
            ))}
          </ul>
        </section>

      </details>
      <details className="tool-options">
        <summary>How to use Zaibi Tools</summary>
        <section aria-labelledby="how-title" className="space-y-4">
          <h2 id="how-title" className="font-display text-2xl font-bold tracking-tight text-ink">
            How it works
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-ink-soft">
            Zaibi Tools has free browser tools for image compression, exact-size photo and signature resizing,
            image conversion, cropping and rotation, image-to-PDF, PDF merge/split, document scanning, PDF-to-JPG,
            CNIC and passport photo sheets, FPSC photo preparation, exact-KB image enlargement, GPS stamps and signature cleanup. Your files stay on your device.
          </p>
          <ol className="grid gap-3 sm:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step} className="rounded-xl border border-line bg-paper-2 p-4">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-gold">
                  Step {index + 1}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step}</p>
              </li>
            ))}
          </ol>
        </section>

      </details>
      <section aria-labelledby="privacy-title" className="rounded-xl border border-doc/20 bg-doc-soft p-5 sm:p-6">
        <h2 id="privacy-title" className="font-display text-xl font-bold text-ink">
          Your files stay in your browser
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
          The tools read and process your files with the HTML5 Canvas API in this browser. They do not upload your
          selected files to a server. The site loads Google Analytics and Ahrefs Analytics.
        </p>
      </section>

      <details className="tool-options">
        <summary>Frequently asked questions</summary>
        <section aria-labelledby="faq-title" className="space-y-4">
          <h2 id="faq-title" className="font-display text-2xl font-bold tracking-tight text-ink">
            Frequently asked questions
          </h2>
          <FaqList items={FAQ_ITEMS} />
        </section>

      </details>
      <MeetCreator />
    </div>
  );
}
