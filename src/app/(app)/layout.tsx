import { AppShell } from "@/components/layout/app-shell";
import { requireRole } from "@/lib/auth/guards";

/**
 * Application layout — wraps all internal (admin/staff) pages inside the route
 * group `(app)`, which does not affect the URL structure.
 *
 * Access is enforced here on the server in addition to the request-time proxy.
 * `instant = false` allows this segment to read the session cookies without a
 * Suspense boundary under Cache Components.
 */
export const instant = false;

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await requireRole("admin", "staff");
  return <AppShell profile={profile}>{children}</AppShell>;
}
