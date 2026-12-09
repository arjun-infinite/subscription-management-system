import { MobileNav } from "./mobile-nav";

/**
 * Top application header.
 *
 * UI-only for the foundation section. Contains no non-functional actions:
 * it provides mobile navigation and a workspace label until feature
 * toolbars are introduced in later sections.
 */
export function Header() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border/60 bg-background/80 px-4 backdrop-blur md:px-8">
      <MobileNav />
      <span className="text-sm font-semibold tracking-tight text-foreground md:hidden">
        Brightloop
      </span>
      <span className="hidden text-xs font-medium uppercase tracking-wider text-muted-foreground md:inline">
        Subscription Management
      </span>
    </header>
  );
}
