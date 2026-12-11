"use client";

import { useSearchParams } from "next/navigation";
import { ActionMessage } from "./action-message";

const ERROR_MESSAGES: Record<string, string> = {
  link: "That link is invalid or has expired. Please try again.",
};

/**
 * Surfaces auth-related messages passed via the URL (for example when the
 * `/auth/callback` route cannot verify a link). Reads `useSearchParams`, so it
 * must be rendered inside a `<Suspense>` boundary.
 */
export function AuthNotice() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  if (!error) return null;

  return (
    <ActionMessage tone="error">
      {ERROR_MESSAGES[error] ?? "Something went wrong. Please try again."}
    </ActionMessage>
  );
}
