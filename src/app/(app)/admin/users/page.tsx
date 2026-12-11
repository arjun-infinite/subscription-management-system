import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { createClient } from "@/lib/supabase/server";
import { requireRole } from "@/lib/auth/guards";
import { roleLabel } from "@/lib/auth/roles";
import { CreateStaffForm } from "@/features/auth/components/create-staff-form";
import type { UserRole } from "@/types/database.types";

export const metadata = {
  title: "User management",
};

export const instant = false;

const ROLE_VARIANT: Record<UserRole, "primary" | "secondary" | "outline"> = {
  admin: "primary",
  staff: "secondary",
  customer: "outline",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(
    new Date(value)
  );
}

export default async function AdminUsersPage() {
  await requireRole("admin");

  const supabase = await createClient();
  const { data: users, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8 pb-10">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          User management
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review team roles and add staff accounts.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Add a staff account</CardTitle>
          <CardDescription>
            Staff can access the internal dashboard. Accounts are created
            confirmed and can sign in immediately.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CreateStaffForm />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Team members</CardTitle>
          <CardDescription>
            {users && users.length > 0
              ? `${users.length} account${users.length === 1 ? "" : "s"} in this workspace.`
              : "No accounts yet."}
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0 pb-0 sm:px-0 sm:pb-0">
          {users && users.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium text-foreground">
                      {user.full_name?.trim() || "—"}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {user.email}
                    </TableCell>
                    <TableCell>
                      <Badge variant={ROLE_VARIANT[user.role]}>
                        {roleLabel(user.role)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(user.created_at)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="px-5 pb-6 sm:px-6">
              <p className="text-sm text-muted-foreground">
                {error
                  ? "Unable to load users right now."
                  : "No profiles found yet."}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
