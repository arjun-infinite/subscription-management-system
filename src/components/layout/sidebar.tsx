"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CreditCard,
  FileText,
  Layers,
  LayoutDashboard,
  Package,
  RefreshCw,
  Settings,
  ShieldCheck,
  Sparkles,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types/database.types";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "Products", href: "/products", icon: Package },
  { label: "Plans", href: "/plans", icon: Layers },
  { label: "Subscriptions", href: "/subscriptions", icon: RefreshCw },
  { label: "Invoices", href: "/invoices", icon: FileText },
  { label: "Payments", href: "/payments", icon: CreditCard },
  { label: "Discounts", href: "/discounts", icon: Tag },
  { label: "Settings", href: "/settings", icon: Settings },
];

const ADMIN_NAV_ITEMS: NavItem[] = [
  { label: "Users", href: "/admin/users", icon: ShieldCheck },
];

interface SidebarProps {
  role: UserRole;
  onNavClick?: () => void;
}

export function Sidebar({ role, onNavClick }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-border/60 bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center px-5">
        <Link
          href="/"
          onClick={onNavClick}
          className="flex items-center gap-2.5"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold leading-tight tracking-tight">
              Brightloop
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
              Subscription management
            </span>
          </span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4 pt-2">
        <ul className="space-y-0.5">
          {MAIN_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              active={isActive(pathname, item.href)}
              onNavClick={onNavClick}
            />
          ))}
        </ul>

        {role === "admin" ? (
          <div className="mt-6">
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Administration
            </p>
            <ul className="space-y-0.5">
              {ADMIN_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  active={isActive(pathname, item.href)}
                  onNavClick={onNavClick}
                />
              ))}
            </ul>
          </div>
        ) : null}
      </nav>

      <div className="border-t border-border/60 px-5 py-4">
        <p className="text-xs text-muted-foreground">Brightloop v1.0</p>
      </div>
    </aside>
  );
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({
  item,
  active,
  onNavClick,
}: {
  item: NavItem;
  active: boolean;
  onNavClick?: () => void;
}) {
  const Icon = item.icon;

  return (
    <li>
      <Link
        href={item.href}
        onClick={onNavClick}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex h-9 items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
          active && "bg-accent text-accent-foreground"
        )}
      >
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        <span>{item.label}</span>
      </Link>
    </li>
  );
}
