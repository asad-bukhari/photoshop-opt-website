import { redirect } from 'next/navigation';
import { getProAccess } from '@/lib/auth/server';
import { BulkPdfGeneratorTool } from '@/components/BulkPdfGeneratorTool';
import { ToolWorkspace } from '@/components/tool/ToolWorkspace';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Bulk PDF workspace', robots: { index: false, follow: false } };

export default async function Workspace() {
  const access = await getProAccess();
  if (access.status === 401) redirect('/sign-in');
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mb-1 font-mono text-xs font-bold uppercase tracking-widest text-doc">Pro · Document workspace</p>
          <h1 className="font-display text-2xl font-bold sm:text-3xl">Bulk PDF Generator</h1>
        </div>
        <a href="/account" className="inline-flex min-h-11 items-center font-semibold text-doc">Your account</a>
      </header>
      {access.status === 200 ? <ToolWorkspace><BulkPdfGeneratorTool /></ToolWorkspace> : (
        <section className="space-y-3 rounded-2xl border border-line bg-paper-2 p-6">
          <h2 className="text-xl font-bold">{access.status === 403 ? 'Pro access required' : 'Access check unavailable'}</h2>
          <p>{access.status === 403 ? 'Check your plan in your account. You can still use all free tools.' : 'Please try again later.'}</p>
          <a href="/#tools" className="inline-flex min-h-11 items-center font-semibold text-doc">Browse free tools</a>
        </section>
      )}
    </div>
  );
}
