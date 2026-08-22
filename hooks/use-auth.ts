"use client";

import { useSession, signOut, signIn } from "next-auth/react";

/**
 * Client-side auth helpers built on next-auth's session context.
 * Requires the app to be wrapped in <SessionProvider> (see app/layout.tsx).
 */
export function useAuth() {
  const { data: session, status } = useSession();

  return {
    user: session?.user ?? null,
    isAuthenticated: status === "authenticated",
    isLoading: status === "loading",
    isAdmin: session?.user?.role === "ADMIN",
    signIn,
    signOut,
  };
}