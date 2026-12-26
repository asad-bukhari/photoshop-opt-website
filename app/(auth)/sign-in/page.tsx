import { AuthButton } from '@/components/AuthButton';
import { authConfigured } from '@/lib/auth/server';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Sign in' };

export default async function SignIn({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <>
      <h1 className="font-display text-3xl font-bold">Sign in</h1>
      <p className="text-ink-soft">Use Google to access your account. All free tools work without signing in.</p>
      {error && <p role="alert" className="text-stamp">Sign-in didn’t finish. Please try again.</p>}
      {authConfigured() ? <AuthButton action="sign-in" /> :
        <p role="status" className="rounded-xl bg-gold-soft p-4 text-gold">Google sign-in is currently unavailable.</p>}
    </>
  );
}
