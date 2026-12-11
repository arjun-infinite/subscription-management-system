"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, LogOut, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/actions/auth";
import { roleLabel } from "@/lib/auth/roles";
import type { CurrentProfile } from "@/lib/auth/guards";
import type { UserRole } from "@/types/database.types";
import { cn } from "@/lib/utils";

const ROLE_VARIANT: Record<
  UserRole,
  "primary" | "secondary" | "outline"
> = {
  admin: "primary",
  staff: "secondary",
  customer: "outline",
};

export function ProfileMenu({ profile }: { profile: CurrentProfile }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const displayName = profile.full_name?.trim() || profile.email;
  const firstName = displayName.split(/\s+/)[0];
  const initial = displayName.charAt(0).toUpperCase() || "?";

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <Button
        type="button"
        variant="ghost"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="h-9 gap-2 px-2"
      >
        <span
          className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
          aria-hidden="true"
        >
          {initial}
        </span>
        <span className="hidden max-w-[9rem] truncate text-sm font-medium text-foreground sm:inline">
          {firstName}
        </span>
        <ChevronDown
          className={cn(
            "hidden size-3.5 text-muted-foreground transition-transform sm:block",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
        <span className="sr-only">Open profile menu</span>
      </Button>

      {open ? (
        <div
          role="menu"
          aria-label="Account"
          className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-xl border border-border/60 bg-popover text-popover-foreground shadow-lg"
        >
          <div className="space-y-1.5 border-b border-border/60 p-3">
            <div className="flex items-center gap-2.5">
              <span
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
                aria-hidden="true"
              >
                {initial}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {displayName}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {profile.email}
                </p>
              </div>
            </div>
            <Badge variant={ROLE_VARIANT[profile.role]}>
              {roleLabel(profile.role)}
            </Badge>
          </div>

          <div className="p-1.5">
            <Link
              role="menuitem"
              href="/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-md px-2.5 py-2 text-sm text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Settings
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              Profile &amp; settings
            </Link>
            <form action={signOut}>
              <button
                type="submit"
                role="menuitem"
                className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-sm text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <LogOut
                  className="size-4 text-muted-foreground"
                  aria-hidden="true"
                />
                Sign out
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
