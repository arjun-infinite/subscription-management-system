import { MobileNav } from "./mobile-nav";
import { AccountSummary } from "./account-summary";
import type { CurrentProfile } from "@/lib/auth/guards";

export function Header({ profile }: { profile: CurrentProfile }) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border/60 bg-background/80 px-4 backdrop-blur md:px-8">
      <MobileNav role={profile.role} />
      <span className="text-sm font-semibold tracking-tight text-foreground md:hidden">
        Brightloop
      </span>
      <span className="hidden text-xs font-medium uppercase tracking-wider text-muted-foreground md:inline">
        Subscription Management
      </span>
      <div className="ml-auto flex items-center">
        <AccountSummary profile={profile} />
      </div>
    </header>
  );
}
