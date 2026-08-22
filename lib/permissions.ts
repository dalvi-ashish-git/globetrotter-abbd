import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { DEFAULT_LOGIN_REDIRECT } from "@/lib/constants";

type SessionUser = {
  id: string;
  email?: string | null;
  name?: string | null;
  image?: string | null;
  role: "USER" | "ADMIN";
};

/**
 * Returns the current session user, or null when unauthenticated.
 * Safe to call from server components, route handlers and server actions.
 */
export async function getCurrentUser(): Promise<SessionUser | null> {
  const session = await auth();
  if (!session?.user?.id) return null;

  return {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    image: session.user.image,
    role: session.user.role ?? "USER",
  };
}

/** Redirects to /login unless the visitor is authenticated. */
export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect(DEFAULT_LOGIN_REDIRECT === "/dashboard" ? "/login" : DEFAULT_LOGIN_REDIRECT);
  }
  return user;
}

/** Redirects non-admin users (and guests) away from admin-only areas. */
export async function requireAdmin(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  if (user.role !== "ADMIN") {
    redirect("/dashboard");
  }
  return user;
}

/** Whether a user may edit the given trip (owner or EDIT collaborator). */
export function canEditTrip(
  trip: { userId: string },
  user: { id: string; role: string } | null
): boolean {
  if (!user) return false;
  if (user.role === "ADMIN") return true;
  return trip.userId === user.id;
}