'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { LogOut, Loader2 } from 'lucide-react';

export function SignOutButton({ className = '' }: { className?: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    await signOut({ redirect: false });
    startTransition(() => {
      router.push('/login');
      router.refresh();
    });
  };

  const busy = isSigningOut || isPending;

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={busy}
      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
      {busy ? 'Signing out…' : 'Sign out'}
    </button>
  );
}