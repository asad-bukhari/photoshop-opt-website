import type { Metadata } from 'next';

export const metadata: Metadata = {
  robots: { index: false, follow: false }
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto my-8 max-w-md space-y-5 rounded-2xl border border-line bg-paper-2 p-6 shadow-sm sm:my-16 sm:p-8">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-doc">Zaibi Tools · Account</p>
      {children}
      <a href="/" className="inline-flex min-h-11 items-center font-medium text-doc">Browse free tools</a>
    </section>
  );
}
