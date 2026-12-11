import { LogOut } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/actions/auth";
import { roleLabel } from "@/lib/auth/roles";
import type { CurrentProfile } from "@/lib/auth/guards";
import type { UserRole } from "@/types/database.types";

const ROLE_VARIANT: Record<
  UserRole,
  "primary" | "secondary" | "outline"
> = {
  admin: "primary",
  staff: "secondary",
  customer: "outline",
};

export function AccountSummary({ profile }: { profile: CurrentProfile }) {
  const displayName = profile.full_name?.trim() || profile.email;
  const initial = displayName.charAt(0).toUpperCase() || "?";

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
        aria-hidden="true"
      >
        {initial}
      </div>
      <div className="hidden text-right sm:block">
        <p className="max-w-[12rem] truncate text-sm font-medium leading-tight text-foreground">
          {displayName}
        </p>
        <p className="max-w-[12rem] truncate text-xs leading-tight text-muted-foreground">
          {profile.email}
        </p>
      </div>
      <Badge variant={ROLE_VARIANT[profile.role]}>
        {roleLabel(profile.role)}
      </Badge>
      <form action={signOut}>
        <Button
          type="submit"
          variant="outline"
          size="sm"
          className="gap-1.5"
          aria-label="Log out"
        >
          <LogOut className="size-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Log out</span>
        </Button>
      </form>
    </div>
  );
}
