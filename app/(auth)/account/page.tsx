import { redirect } from 'next/navigation';
import { getProAccess } from '@/lib/auth/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { plans, sandbox } from '@/lib/billing/config';
import { customerFor } from '@/lib/billing/paddle';
import { configuredAuthOrigin, productionOrigin } from '@/lib/auth/origin';
import { SUPPORT_EMAIL, SUPPORT_LINK } from '@/lib/data/support';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Account' };

export default async function Account({ searchParams }: { searchParams: Promise<{ billing?: string }> }) {
  const access = await getProAccess();
  if (access.status === 401) redirect('/sign-in');
  const { env } = getCloudflareContext();
  const production = configuredAuthOrigin(env) === productionOrigin;
  const configured = Boolean(sandbox(env));
  const customer = configured && access.status !== 503 && await customerFor(env.DB, access.userId).catch(() => null);
  const { billing } = await searchParams;
  return (
    <>
      <h1 className="font-display text-3xl font-bold">Your account</h1>
      {access.status === 503 ? (
        <p role="alert">Account details are temporarily unavailable.</p>
      ) : (
        <dl className="space-y-2">
          <dt className="text-sm text-ink-soft">Signed in as</dt>
          <dd className="break-all font-semibold">{access.email}</dd>
          <dt className="text-sm text-ink-soft">Plan</dt>
          <dd className="font-semibold">{access.status === 200 ? 'Pro' : 'Free'}</dd>
        </dl>
      )}
      {access.status === 200 && (
        <a href="/account/bulk-image-processor" className="flex min-h-12 items-center justify-center rounded-xl bg-doc px-3 font-semibold text-white">
          Open Bulk Image Processor
        </a>
      )}
      {access.status === 200 && (
        <a href="/account/bulk-pdf-generator" className="flex min-h-12 items-center justify-center rounded-xl bg-doc px-3 font-semibold text-white">
          Open Bulk PDF Generator
        </a>
      )}
      {access.status !== 503 && (
        <section className="space-y-3 border-t border-line pt-5">
          <h2 className="font-display text-xl font-bold">{production ? 'Pro membership' : 'Pro · Paddle sandbox'}</h2>
          <p className="text-sm text-ink-soft">{production ? 'Subscriptions are not available yet.' : 'Test payments only.'} All free tools remain available without a subscription.</p>
          {billing === 'unavailable' && <p role="alert" className="text-stamp">Billing couldn’t open. Retry the same plan or check your subscription in the portal.</p>}
          {!configured ? <p className="text-sm text-ink-soft">{production ? 'Real payments are disabled.' : 'Sandbox billing is unavailable.'}</p> : (
            <>
              {access.status === 403 && Object.entries(plans(env)).map(([action, plan]) => (
                <form key={action} method="post" action={'/api/billing/' + action}>
                  <button className="min-h-12 w-full rounded-xl bg-doc px-3 py-3 font-semibold text-white hover:bg-doc-bright">
                    Test Pro · USD {(plan.cents / 100).toFixed(2)} / {plan.interval}
                  </button>
                </form>
              ))}
              {customer && <form method="post" action="/api/billing/portal">
                <button className="min-h-12 w-full rounded-xl border border-rule font-semibold">Manage sandbox billing</button>
              </form>}
            </>
          )}
        </section>
      )}
      <p className="text-sm text-ink-soft">For account access or deletion requests, contact <a href={SUPPORT_LINK} className="font-semibold text-doc hover:underline">{SUPPORT_EMAIL}</a>. We verify account ownership before changing records.</p>
      <a href="/sign-out" className="flex min-h-12 items-center justify-center rounded-xl border border-rule font-semibold">Sign out</a>
    </>
  );
}
