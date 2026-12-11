"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CreditCard,
  FileText,
  Layers,
  LayoutDashboard,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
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
  collapsible?: boolean;
}

export function Sidebar({
  role,
  onNavClick,
  collapsible = false,
}: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const isCollapsed = collapsible && collapsed;

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-border/60 bg-sidebar text-sidebar-foreground transition-[width] duration-200",
        isCollapsed ? "w-[4.5rem]" : "w-64"
      )}
    >
      <div
        className={cn(
          "flex h-16 items-center",
          isCollapsed ? "justify-center px-2" : "px-5"
        )}
      >
        <Link
          href="/"
          onClick={onNavClick}
          aria-label="Brightloop home"
          className="flex items-center gap-2.5"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          {!isCollapsed ? (
            <span className="flex flex-col">
              <span className="text-sm font-semibold leading-tight tracking-tight">
                Brightloop
              </span>
              <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                Subscription management
              </span>
            </span>
          ) : null}
        </Link>
      </div>

      <nav
        className={cn(
          "flex-1 overflow-y-auto pb-4 pt-2",
          isCollapsed ? "px-2" : "px-3"
        )}
      >
        <ul className="space-y-0.5">
          {MAIN_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              active={isActive(pathname, item.href)}
              onNavClick={onNavClick}
              collapsed={isCollapsed}
            />
          ))}
        </ul>

        {role === "admin" ? (
          <div className={cn(isCollapsed ? "mt-4" : "mt-6")}>
            {isCollapsed ? (
              <div className="mx-auto mb-2 h-px w-6 bg-border/60" />
            ) : (
              <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Administration
              </p>
            )}
            <ul className="space-y-0.5">
              {ADMIN_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  active={isActive(pathname, item.href)}
                  onNavClick={onNavClick}
                  collapsed={isCollapsed}
                />
              ))}
            </ul>
          </div>
        ) : null}
      </nav>

      <div className="border-t border-border/60 p-2">
        {collapsible ? (
          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-pressed={isCollapsed}
            title={isCollapsed ? "Expand sidebar" : undefined}
            className={cn(
              "flex h-9 items-center gap-3 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
              isCollapsed ? "mx-auto w-9 justify-center" : "w-full px-3"
            )}
          >
            {isCollapsed ? (
              <PanelLeftOpen className="size-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="size-4" aria-hidden="true" />
            )}
            {!isCollapsed ? <span>Collapse sidebar</span> : null}
          </button>
        ) : null}
        {!isCollapsed ? (
          <p className="px-3 py-2 text-xs text-muted-foreground">
            Brightloop v1.0
          </p>
        ) : null}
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
  collapsed,
}: {
  item: NavItem;
  active: boolean;
  onNavClick?: () => void;
  collapsed: boolean;
}) {
  const Icon = item.icon;

  return (
    <li>
      <Link
        href={item.href}
        onClick={onNavClick}
        aria-current={active ? "page" : undefined}
        aria-label={collapsed ? item.label : undefined}
        title={collapsed ? item.label : undefined}
        className={cn(
          "flex h-9 items-center rounded-md text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
          collapsed ? "justify-center px-0" : "gap-3 px-3",
          active && "bg-accent text-accent-foreground"
        )}
      >
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        {!collapsed ? <span>{item.label}</span> : null}
      </Link>
    </li>
  );
}
