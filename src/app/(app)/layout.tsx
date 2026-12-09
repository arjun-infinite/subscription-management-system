import { AppShell } from "@/components/layout/app-shell";

/**
 * Application layout — wraps all authenticated application pages.
 *
 * This is an App Router route group layout (`(app)`). The route group does
 * not affect the URL structure. New pages added inside `src/app/(app)/...`
 * are automatically wrapped in the shell.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
