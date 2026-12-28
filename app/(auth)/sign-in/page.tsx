import { AuthButton } from '@/components/AuthButton';
import { authConfigured } from '@/lib/auth/server';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Sign in' };

export default async function SignIn({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  if (!authConfigured()) return (
    <>
      <h1 className="font-display text-3xl font-bold">Pro is currently unavailable</h1>
      <p>Sign-in and checkout are disabled. All 15 free tools work without an account.</p>
    </>
  );
  return (
    <>
      <h1 className="font-display text-3xl font-bold">Sign in</h1>
      <p className="text-ink-soft">Use Google to create or access a free account. All free tools work without signing in. Pro subscriptions and payments are not available yet.</p>
      {error && <p role="alert" className="text-stamp">Sign-in didn’t finish. Please try again.</p>}
      <p className="text-sm text-ink-soft">See our <a href="/privacy" className="font-semibold text-doc hover:underline">Privacy Policy</a> for account data and the support contact.</p>
      <AuthButton action="sign-in" />
    </>
  );
}
