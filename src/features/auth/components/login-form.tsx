"use client";

import Link from "next/link";
import { useActionState } from "react";
import { LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { signIn } from "@/lib/actions/auth";
import { initialAuthState } from "@/lib/validation/auth";
import { ActionMessage } from "./action-message";
import { FormField } from "./form-field";
import { PasswordField } from "./password-field";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(signIn, initialAuthState);

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state.status === "error" && state.message ? (
        <ActionMessage tone="error">{state.message}</ActionMessage>
      ) : null}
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
        placeholder="Your password"
        autoComplete="current-password"
        required
        error={state.fieldErrors?.password?.[0]}
      />
      <div className="flex justify-end">
        <Link
          href="/forgot-password"
          className="text-xs font-medium text-primary underline-offset-4 hover:underline"
        >
          Forgot password?
        </Link>
      </div>
      <Button type="submit" className="h-10 w-full" disabled={pending}>
        <LogIn className="size-4" aria-hidden="true" />
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
