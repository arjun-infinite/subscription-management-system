"use client";

import { useActionState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { forgotPassword } from "@/lib/actions/auth";
import { initialAuthState } from "@/lib/validation/auth";
import { ActionMessage } from "./action-message";
import { FormField } from "./form-field";

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(
    forgotPassword,
    initialAuthState
  );

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state.status === "success" && state.message ? (
        <ActionMessage tone="success">{state.message}</ActionMessage>
      ) : null}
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
      <Button type="submit" className="h-10 w-full" disabled={pending}>
        <Mail className="size-4" aria-hidden="true" />
        {pending ? "Sending link…" : "Send reset link"}
      </Button>
    </form>
  );
}
