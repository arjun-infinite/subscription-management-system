"use client";

import { useActionState } from "react";
import { KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { updatePassword } from "@/lib/actions/auth";
import { PASSWORD_REQUIREMENTS, initialAuthState } from "@/lib/validation/auth";
import { ActionMessage } from "./action-message";
import { PasswordField } from "./password-field";

export function ResetPasswordForm() {
  const [state, formAction, pending] = useActionState(
    updatePassword,
    initialAuthState
  );

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state.status === "error" && state.message ? (
        <ActionMessage tone="error">{state.message}</ActionMessage>
      ) : null}
      <PasswordField
        id="password"
        name="password"
        label="New password"
        placeholder="Create a new password"
        autoComplete="new-password"
        required
        hint={PASSWORD_REQUIREMENTS}
        error={state.fieldErrors?.password?.[0]}
      />
      <PasswordField
        id="confirmPassword"
        name="confirmPassword"
        label="Confirm new password"
        placeholder="Re-enter your new password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.confirmPassword?.[0]}
      />
      <Button type="submit" className="h-10 w-full" disabled={pending}>
        <KeyRound className="size-4" aria-hidden="true" />
        {pending ? "Updating password…" : "Update password"}
      </Button>
    </form>
  );
}
