import { authConfigured } from '@/lib/auth/server';
import { redirect } from 'next/navigation';
import { AuthButton } from '@/components/AuthButton';

export const metadata = { title: 'Sign out' };
export const dynamic = 'force-dynamic';

export default function SignOut() {
  if (!authConfigured()) redirect('/sign-in');
  return (
    <>
      <h1 className="font-display text-3xl font-bold">Sign out?</h1>
      <p className="text-ink-soft">This ends your Zaibi Tools session in this browser.</p>
      <AuthButton action="sign-out" />
      <a href="/account" className="flex min-h-11 items-center font-medium text-doc">Back to account</a>
    </>
  );
}
