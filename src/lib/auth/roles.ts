import type { UserRole } from "@/types/database.types";

export const USER_ROLES = ["admin", "staff", "customer"] as const;

export function isUserRole(value: unknown): value is UserRole {
  return (
    typeof value === "string" &&
    (USER_ROLES as readonly string[]).includes(value)
  );
}

export function isInternalRole(role: UserRole): boolean {
  return role === "admin" || role === "staff";
}

/** Landing route for a given role. Customers use the portal; staff/admin the dashboard. */
export function homePathForRole(role: UserRole): string {
  return role === "customer" ? "/portal" : "/";
}

export function roleLabel(role: UserRole): string {
  switch (role) {
    case "admin":
      return "Admin";
    case "staff":
      return "Staff";
    default:
      return "Customer";
  }
}
