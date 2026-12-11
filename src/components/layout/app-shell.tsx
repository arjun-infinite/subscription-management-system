import type { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { Header } from "./header";
import type { CurrentProfile } from "@/lib/auth/guards";

export function AppShell({
  children,
  profile,
}: {
  children: ReactNode;
  profile: CurrentProfile;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground antialiased">
      <div className="hidden md:flex md:shrink-0">
        <Sidebar role={profile.role} collapsible />
      </div>

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header profile={profile} />

        <main
          id="main-content"
          className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 md:px-8 md:py-8 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
