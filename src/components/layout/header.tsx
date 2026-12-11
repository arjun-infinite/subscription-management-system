import { MobileNav } from "./mobile-nav";
import { PageBreadcrumb } from "./page-breadcrumb";
import { CommandMenu } from "./command-menu";
import { ProfileMenu } from "./profile-menu";
import type { CurrentProfile } from "@/lib/auth/guards";

export function Header({ profile }: { profile: CurrentProfile }) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border/60 bg-background/80 px-4 backdrop-blur md:gap-3 md:px-8">
      <MobileNav role={profile.role} />
      <div className="min-w-0 flex-1">
        <PageBreadcrumb />
      </div>
      <div className="flex items-center gap-1 md:gap-2">
        <CommandMenu role={profile.role} />
        <ProfileMenu profile={profile} />
      </div>
    </header>
  );
}
