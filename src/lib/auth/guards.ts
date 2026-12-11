import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/database.types";
import { homePathForRole } from "@/lib/auth/roles";

export type CurrentProfile = {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

/**
 * Reads the authenticated Supabase user for the current request.
 * Memoized per request with React `cache`.
 */
export const getSessionUser = cache(async () => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error) return null;
  return data.user ?? null;
});

/**
 * Reads the current user's profile (including role) for the current request.
 * Memoized per request with React `cache`.
 */
export const getCurrentProfile = cache(
  async (): Promise<CurrentProfile | null> => {
    const user = await getSessionUser();
    if (!user) return null;

    const supabase = await createClient();
    const { data, error } = await supabase
      .from("profiles")
      .select("id, email, full_name, role, avatar_url, created_at, updated_at")
      .eq("id", user.id)
      .maybeSingle();

    if (error || !data) return null;
    return data;
  }
);

/** Requires an authenticated user, otherwise redirects to the login page. */
export async function requireUser() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  return user;
}

/** Requires an authenticated user with a provisioned profile. */
export async function requireProfile(): Promise<CurrentProfile> {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");

  return profile;
}

/**
 * Requires the current user to have one of the given roles. Users whose role is
 * not allowed are redirected to the home route for their own role.
 */
export async function requireRole(
  ...roles: UserRole[]
): Promise<CurrentProfile> {
  const profile = await requireProfile();

  if (!roles.includes(profile.role)) {
    redirect(homePathForRole(profile.role));
  }

  return profile;
}
