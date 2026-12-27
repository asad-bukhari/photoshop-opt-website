import { ArrowRight, Images } from 'lucide-react';
import { ToolPage } from '@/components/tool/ToolPage';
import { requireTool } from '@/lib/data/tools';
import { buildToolMetadata } from '@/lib/utils/toolMetadata';
import { buildToolSchema } from '@/lib/utils/toolSchema';

const tool = requireTool('bulk-image-processor');
export const metadata = buildToolMetadata(tool);

export default function BulkImagePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildToolSchema(tool)) }} />
      <ToolPage toolId={tool.id}>
        <section className="grid items-center gap-6 rounded-2xl border border-line bg-paper-2 p-5 shadow-sm sm:grid-cols-2 sm:p-8">
          <div className="space-y-4">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-gold">Pro workspace</p>
            <h2 className="font-display text-2xl font-bold">One preset for a whole collection</h2>
            <p className="text-ink-soft">Resize, watermark, convert and rename images. Check the actual output size for each photo before saving your ZIP.</p>
            <a href="/account/bulk-image-processor" className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-doc px-5 py-3 font-bold text-white hover:bg-doc-bright">
              Open workspace <ArrowRight size={18} />
            </a>
            <p className="text-sm text-ink-soft">Requires Pro access. Billing is currently sandbox only.</p>
          </div>
          <div className="space-y-4 rounded-xl border border-rule bg-paper p-5">
            <h3 className="flex items-center gap-2 font-semibold"><Images size={20} className="text-doc" /> Just need smaller files?</h3>
            <p className="text-ink-soft">Compress multiple photos, compare the results and download each image for free. No account needed.</p>
            <a href="/image-compressor" className="inline-flex min-h-11 items-center gap-2 font-bold text-doc">Free Image Compressor <ArrowRight size={16} /></a>
          </div>
        </section>
        <p>Use up to 50 photos at a time. PNG keeps transparency and has no target size control. JPG uses a white background. Animated files produce a still image. The ZIP excludes failed and over-target results.</p>
      </ToolPage>
    </>
  );
}
