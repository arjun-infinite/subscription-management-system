import { Suspense } from "react";
import Link from "next/link";
import { AuthCard } from "@/features/auth/components/auth-card";
import { AuthNotice } from "@/features/auth/components/auth-notice";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <AuthCard
      title="Sign in"
      description="Welcome back. Sign in to manage your subscriptions."
      footer={
        <>
          New to Brightloop?{" "}
          <Link
            href="/register"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <div className="space-y-4">
        <Suspense fallback={null}>
          <AuthNotice />
        </Suspense>
        <LoginForm />
      </div>
    </AuthCard>
  );
}
