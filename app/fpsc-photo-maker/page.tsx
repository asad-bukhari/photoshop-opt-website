import type { Metadata } from 'next';
import { FpscPhotoTool } from '@/components/FpscPhotoTool';
import { ToolPage } from '@/components/tool/ToolPage';
import { requireTool } from '@/lib/data/tools';
import { buildToolMetadata } from '@/lib/utils/toolMetadata';
import { buildToolSchema } from '@/lib/utils/toolSchema';

const tool = requireTool('fpsc-photo-maker');

export const metadata: Metadata = buildToolMetadata(tool);

const schema = buildToolSchema(tool);

export default function FpscPhotoMakerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ToolPage toolId={tool.id}>
        <FpscPhotoTool />
        <section className="mt-5 space-y-3 rounded-2xl border border-line bg-paper-2 p-4 sm:p-5">
          <h2 className="font-display text-xl font-bold text-ink">FPSC photo requirements and limits</h2>
          <p className="text-sm leading-relaxed text-ink-soft">
            The Federal Public Service Commission’s General Recruitment application guidance asks for a recent
            passport-size photo in JPG or JPEG format, below 30 KB. This maker uses a conservative target of
            29,000 bytes and checks the resulting file’s actual byte size.
          </p>
          <p className="text-sm leading-relaxed text-ink-soft">
            Read the{' '}
            <a
              href="https://cp.fpsc.gov.pk/gr_one/Guidelines_for_Online_Application_Submission_FPSC_updated_09-09-2025.pdf#page=2"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-doc underline underline-offset-2"
            >
              official FPSC application guide (page 2)
            </a>
            {' '}and the advertisement for your specific post before submitting. The guide does not specify
            exact pixel dimensions, so this tool does not enforce them.
          </p>
          <p className="text-sm leading-relaxed text-ink-soft">
            A size check does not guarantee that your photo will be accepted. Start with a genuine, recent,
            clear passport-style portrait. Check the face, framing and background in the downloaded photo.
            The tool does not retouch faces, remove backgrounds, create official photographs or submit forms.
          </p>
        </section>
      </ToolPage>
    </>
  );
}
