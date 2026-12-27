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
      <p className="text-ink-soft">Use Google to access your account. All free tools work without signing in.</p>
      {error && <p role="alert" className="text-stamp">Sign-in didn’t finish. Please try again.</p>}
      <AuthButton action="sign-in" />
    </>
  );
}
