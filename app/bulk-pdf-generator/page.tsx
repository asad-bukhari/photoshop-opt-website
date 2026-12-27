import { ArrowRight, Files } from 'lucide-react';
import { ToolPage } from '@/components/tool/ToolPage';
import { requireTool } from '@/lib/data/tools';
import { buildToolMetadata } from '@/lib/utils/toolMetadata';
import { buildToolSchema } from '@/lib/utils/toolSchema';

const tool = requireTool('bulk-pdf-generator');
export const metadata = buildToolMetadata(tool);

export default function BulkPdfPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildToolSchema(tool)) }} />
      <ToolPage toolId={tool.id}>
        <section className="grid items-center gap-6 rounded-2xl border border-line bg-paper-2 p-5 shadow-sm sm:grid-cols-2 sm:p-8">
          <div className="space-y-4">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold">Pro currently unavailable</p>
            <h2 className="font-display text-2xl font-bold">One template, one PDF per row</h2>
            <p className="text-ink-soft">Match CSV columns to text fields or tap a page to place text. Preview your records, then save a ZIP or a combined PDF.</p>
            <p className="text-sm text-ink-soft">This is a feature preview. Sign-in and checkout are disabled.</p>
            <a className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-doc px-5 py-3 font-bold text-white hover:bg-doc-bright" href="/merge-pdf">
              Merge existing PDFs for free <ArrowRight size={18} />
            </a>
          </div>
          <div className="rounded-xl border border-rule bg-paper p-4">
            <h3 className="flex items-center gap-2 font-semibold"><Files className="text-doc" size={19} /> Example certificate batch</h3>
            <div className="my-4 divide-y divide-line rounded-lg border border-line bg-paper-2 px-3 font-mono text-xs">
              {['ID,Name', '001,Ana', '002,Sam', '003,Jo'].map((line, i) => (
                <div key={line} className="flex flex-wrap justify-between gap-2 py-3">
                  <span>{line}</span><span className="text-doc">{i ? 'award-00' + i + '.pdf' : 'Output'}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-ink-soft">A filename pattern of <code>award-{'{ID}'}</code> keeps leading zeros.</p>
          </div>
        </section>
        <p>Use up to 100 rows and a PDF up to 5 MB and 10 pages. Exports are limited to 200 total pages and 30 MB of individual PDFs. Use single-line Western text. Forms are flattened. Protected, signed and XFA templates are unsupported.</p>
      </ToolPage>
    </>
  );
}
