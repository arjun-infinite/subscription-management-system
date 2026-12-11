import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AccountSummary } from "@/components/layout/account-summary";
import { requireRole } from "@/lib/auth/guards";

export const instant = false;

/**
 * Customer portal shell. Only customers reach this route; staff and admins are
 * redirected to the internal dashboard by the proxy and the role guard.
 */
export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await requireRole("customer");

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-border/60 bg-background/80 px-4 backdrop-blur sm:px-6 lg:px-8">
        <Link href="/portal" className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            Brightloop
          </span>
          <Badge variant="primary" className="ml-1 hidden sm:inline-flex">
            Customer portal
          </Badge>
        </Link>
        <AccountSummary profile={profile} />
      </header>
      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
