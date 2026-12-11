"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { homePathForRole } from "@/lib/auth/roles";
import {
  fieldErrorState,
  forgotPasswordSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
  type AuthActionState,
} from "@/lib/validation/auth";
import type { UserRole } from "@/types/database.types";

async function getRequestOrigin(): Promise<string> {
  const headerStore = await headers();
  const origin = headerStore.get("origin");
  if (origin) return origin;

  const host =
    headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  if (!host) return "http://localhost:3000";

  const proto =
    headerStore.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");

  return `${proto}://${host}`;
}

function friendlyAuthError(message?: string): string {
  if (!message) return "Something went wrong. Please try again.";
  const normalized = message.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return "Incorrect email or password.";
  }
  if (normalized.includes("email not confirmed")) {
    return "Please confirm your email address before signing in.";
  }
  if (
    normalized.includes("already registered") ||
    normalized.includes("already been registered")
  ) {
    return "An account with this email already exists.";
  }
  if (normalized.includes("rate limit") || normalized.includes("too many")) {
    return "Too many attempts. Please wait a moment and try again.";
  }

  return message;
}

async function roleForUser(userId: string): Promise<UserRole> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();
  return data?.role ?? "customer";
}

/**
 * Best-effort unique email pre-check through the service-role client. If the
 * service-role key is not configured this quietly falls back to Supabase's own
 * uniqueness handling in `signUp`.
 */
async function emailAlreadyRegistered(email: string): Promise<boolean> {
  try {
    const admin = createAdminClient();
    const { data } = await admin
      .from("profiles")
      .select("id")
      .eq("email", email)
      .maybeSingle();
    return Boolean(data);
  } catch {
    return false;
  }
}

export async function signIn(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return fieldErrorState(parsed.error);
  }

  const supabase = await createClient();
  let role: UserRole = "customer";

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error || !data.user) {
      return { status: "error", message: friendlyAuthError(error?.message) };
    }

    role = await roleForUser(data.user.id);
  } catch {
    return {
      status: "error",
      message: "Unable to sign in right now. Please try again.",
    };
  }

  redirect(homePathForRole(role));
}

export async function signUp(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = signUpSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return fieldErrorState(parsed.error);
  }

  const { fullName, email, password } = parsed.data;

  if (await emailAlreadyRegistered(email)) {
    return {
      status: "error",
      fieldErrors: { email: ["An account with this email already exists."] },
    };
  }

  const origin = await getRequestOrigin();
  const supabase = await createClient();
  let hasSession = false;

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${origin}/auth/callback?next=/portal`,
        data: { full_name: fullName },
      },
    });

    if (error) {
      return { status: "error", message: friendlyAuthError(error.message) };
    }

    // With email confirmations enabled Supabase may return an existing user
    // with an empty identities array instead of raising an error.
    if (data.user && data.user.identities && data.user.identities.length === 0) {
      return {
        status: "error",
        fieldErrors: { email: ["An account with this email already exists."] },
      };
    }

    hasSession = Boolean(data.session);
  } catch {
    return {
      status: "error",
      message: "Unable to create your account right now. Please try again.",
    };
  }

  if (hasSession) {
    redirect("/portal");
  }

  return {
    status: "success",
    message:
      "Account created. Check your inbox to confirm your email address, then sign in.",
  };
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function forgotPassword(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = forgotPasswordSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return fieldErrorState(parsed.error);
  }

  const origin = await getRequestOrigin();

  try {
    const supabase = await createClient();
    await supabase.auth.resetPasswordForEmail(parsed.data.email, {
      redirectTo: `${origin}/auth/callback?next=/reset-password`,
    });
  } catch {
    // Ignore errors to avoid leaking which email addresses have accounts.
  }

  return {
    status: "success",
    message:
      "If an account exists for that email, a password reset link is on its way.",
  };
}

export async function updatePassword(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = resetPasswordSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return fieldErrorState(parsed.error);
  }

  const supabase = await createClient();
  let role: UserRole = "customer";

  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return {
        status: "error",
        message: "Your reset link has expired. Request a new one.",
      };
    }

    const { error } = await supabase.auth.updateUser({
      password: parsed.data.password,
    });

    if (error) {
      return { status: "error", message: friendlyAuthError(error.message) };
    }

    role = await roleForUser(user.id);
  } catch {
    return {
      status: "error",
      message: "Unable to update your password right now. Please try again.",
    };
  }

  redirect(homePathForRole(role));
}
