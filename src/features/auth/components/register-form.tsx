"use client";

import Link from "next/link";
import { useActionState } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { signUp } from "@/lib/actions/auth";
import { PASSWORD_REQUIREMENTS, initialAuthState } from "@/lib/validation/auth";
import { ActionMessage } from "./action-message";
import { FormField } from "./form-field";
import { PasswordField } from "./password-field";

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(signUp, initialAuthState);
  const success = state.status === "success";

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state.status === "success" && state.message ? (
        <ActionMessage tone="success">{state.message}</ActionMessage>
      ) : null}
      {state.status === "error" && state.message ? (
        <ActionMessage tone="error">{state.message}</ActionMessage>
      ) : null}
      <FormField
        id="fullName"
        name="fullName"
        label="Full name"
        placeholder="Jane Doe"
        autoComplete="name"
        required
        error={state.fieldErrors?.fullName?.[0]}
      />
      <FormField
        id="email"
        name="email"
        type="email"
        label="Email"
        placeholder="you@company.com"
        autoComplete="email"
        required
        error={state.fieldErrors?.email?.[0]}
      />
      <PasswordField
        id="password"
        name="password"
        label="Password"
        placeholder="Create a password"
        autoComplete="new-password"
        required
        hint={PASSWORD_REQUIREMENTS}
        error={state.fieldErrors?.password?.[0]}
      />
      <PasswordField
        id="confirmPassword"
        name="confirmPassword"
        label="Confirm password"
        placeholder="Re-enter your password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.confirmPassword?.[0]}
      />
      <Button
        type="submit"
        className="h-10 w-full"
        disabled={pending || success}
      >
        <UserPlus className="size-4" aria-hidden="true" />
        {pending ? "Creating account…" : "Create account"}
      </Button>
      {success ? (
        <p className="text-center text-xs text-muted-foreground">
          Once confirmed, you can{" "}
          <Link
            href="/login"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            sign in
          </Link>
          .
        </p>
      ) : null}
    </form>
  );
}
