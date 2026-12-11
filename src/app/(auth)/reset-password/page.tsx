import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AuthCard } from "@/features/auth/components/auth-card";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export const metadata = {
  title: "Set a new password",
};

export const instant = false;

export default async function ResetPasswordPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <AuthCard
        title="Reset link expired"
        description="This password reset link is invalid or has expired."
        footer={
          <Link
            href="/forgot-password"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Request a new link
          </Link>
        }
      >
        <p className="text-sm text-muted-foreground">
          Request a new password reset email to continue.
        </p>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Set a new password"
      description="Choose a strong new password for your account."
      footer={
        <>
          Back to{" "}
          <Link
            href="/login"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            sign in
          </Link>
        </>
      }
    >
      <ResetPasswordForm />
    </AuthCard>
  );
}
