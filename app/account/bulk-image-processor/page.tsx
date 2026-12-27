import { redirect } from 'next/navigation';
import { getProAccess } from '@/lib/auth/server';
import { BulkImageProcessorTool } from '@/components/BulkImageProcessorTool';
import { ToolWorkspace } from '@/components/tool/ToolWorkspace';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Bulk image workspace', robots: { index: false, follow: false } };

export default async function ImageWorkspace() {
  const access = await getProAccess();
  if (access.status === 401) redirect('/sign-in');
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mb-1 font-mono text-xs font-bold uppercase tracking-widest text-doc">Pro · Image workspace</p>
          <h1 className="font-display text-2xl font-bold sm:text-3xl">Bulk Image Processor</h1>
        </div>
        <a href="/account" className="inline-flex min-h-11 items-center font-semibold text-doc">Your account</a>
      </header>
      {access.status === 200 ? <ToolWorkspace><BulkImageProcessorTool /></ToolWorkspace> : (
        <section className="space-y-3 rounded-2xl border border-line bg-paper-2 p-6">
          <h2 className="text-xl font-bold">{access.status === 403 ? 'Pro access required' : 'Access check unavailable'}</h2>
          <p>{access.status === 403 ? 'Check your plan in your account.' : 'Please try again later.'} You can still compress multiple images for free.</p>
          <a href="/image-compressor" className="inline-flex min-h-11 items-center font-semibold text-doc">Free Image Compressor</a>
        </section>
      )}
    </div>
  );
}
