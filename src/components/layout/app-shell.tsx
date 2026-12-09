import { Sidebar } from "./sidebar";
import { Header } from "./header";

/**
 * Reusable application shell.
 *
 * Provides a fixed left sidebar on desktop, a slide-in drawer on mobile,
 * a sticky top header, and a scrollable main content area.
 * The shell is UI-only and contains no authentication or data logic.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground antialiased">
      <div className="hidden md:flex md:shrink-0">
        <Sidebar />
      </div>

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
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
