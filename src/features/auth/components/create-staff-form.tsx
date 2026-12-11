"use client";

import { useActionState } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createStaff } from "@/lib/actions/admin-users";
import { PASSWORD_REQUIREMENTS, initialAuthState } from "@/lib/validation/auth";
import { ActionMessage } from "./action-message";
import { FormField } from "./form-field";
import { PasswordField } from "./password-field";

export function CreateStaffForm() {
  const [state, formAction, pending] = useActionState(
    createStaff,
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
      <div className="grid gap-4 sm:grid-cols-2">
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
          label="Work email"
          placeholder="name@company.com"
          autoComplete="email"
          required
          error={state.fieldErrors?.email?.[0]}
        />
      </div>
      <PasswordField
        id="password"
        name="password"
        label="Temporary password"
        placeholder="Create a temporary password"
        autoComplete="new-password"
        required
        hint={PASSWORD_REQUIREMENTS}
        error={state.fieldErrors?.password?.[0]}
      />
      <Button type="submit" className="h-10" disabled={pending}>
        <UserPlus className="size-4" aria-hidden="true" />
        {pending ? "Creating account…" : "Create staff account"}
      </Button>
    </form>
  );
}
