'use client';

import { useState } from 'react';

export function AuthButton({ action }: { action: 'sign-in' | 'sign-out' }) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const login = action === 'sign-in';

  async function submit() {
    setPending(true);
    setFailed(false);
    try {
      const response = await fetch(login ? '/api/auth/sign-in/social' : '/api/auth/sign-out', {
        method: 'POST'
      });
      if (!response.ok) throw new Error();
      if (login) {
        const url = new URL((await response.json()).url);
        if (url.origin !== 'https://accounts.google.com') throw new Error();
        window.location.assign(url.href);
      } else {
        window.location.replace('/');
      }
    } catch {
      setFailed(true);
      setPending(false);
    }
  }

  return (
    <div className="space-y-3">
      <button type="button" disabled={pending} onClick={submit}
        className="min-h-12 w-full rounded-xl bg-doc px-4 py-3 font-semibold text-white hover:bg-doc-bright disabled:opacity-60">
        {pending ? 'Please wait…' : login ? 'Continue with Google' : 'Sign out'}
      </button>
      {failed && <p role="alert" className="text-stamp">We couldn’t complete that request. Please try again later.</p>}
    </div>
  );
}
