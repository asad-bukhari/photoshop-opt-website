import { redirect } from 'next/navigation';
import { getProAccess } from '@/lib/auth/server';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Account' };

export default async function Account() {
  const access = await getProAccess();
  if (access.status === 401) redirect('/sign-in');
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
      <a href="/sign-out" className="flex min-h-12 items-center justify-center rounded-xl border border-rule font-semibold">Sign out</a>
    </>
  );
}
