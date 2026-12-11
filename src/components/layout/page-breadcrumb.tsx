"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const SEGMENT_LABELS: Record<string, string> = {
  customers: "Customers",
  products: "Products",
  plans: "Plans",
  subscriptions: "Subscriptions",
  invoices: "Invoices",
  payments: "Payments",
  discounts: "Discounts",
  settings: "Settings",
  admin: "Administration",
  users: "Users",
};

interface Crumb {
  href: string;
  label: string;
  current: boolean;
}

function buildCrumbs(pathname: string): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);

  return segments.map((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    return {
      href,
      label: SEGMENT_LABELS[segment] ?? "Details",
      current: index === segments.length - 1,
    };
  });
}

export function PageBreadcrumb() {
  const pathname = usePathname();
  const crumbs = buildCrumbs(pathname);

  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex items-center gap-1.5 text-sm">
        {crumbs.length === 0 ? (
          <li
            aria-current="page"
            className="font-medium text-foreground"
          >
            Overview
          </li>
        ) : (
          <>
            <li className="shrink-0">
              <Link
                href="/"
                className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                Overview
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <li
                key={crumb.href}
                className="flex min-w-0 items-center gap-1.5"
              >
                <ChevronRight
                  className="size-3.5 shrink-0 text-muted-foreground/60"
                  aria-hidden="true"
                />
                {crumb.current ? (
                  <span
                    aria-current="page"
                    className="truncate font-medium text-foreground"
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="truncate text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    {crumb.label}
                  </Link>
                )}
              </li>
            ))}
          </>
        )}
      </ol>
    </nav>
  );
}
