"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CornerDownLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { UserRole } from "@/types/database.types";

interface CommandItem {
  label: string;
  href: string;
  section: string;
}

const BASE_ITEMS: CommandItem[] = [
  { label: "Overview", href: "/", section: "Navigation" },
  { label: "Customers", href: "/customers", section: "Navigation" },
  { label: "Products", href: "/products", section: "Navigation" },
  { label: "Plans", href: "/plans", section: "Navigation" },
  { label: "Subscriptions", href: "/subscriptions", section: "Navigation" },
  { label: "Invoices", href: "/invoices", section: "Navigation" },
  { label: "Payments", href: "/payments", section: "Navigation" },
  { label: "Discounts", href: "/discounts", section: "Navigation" },
  { label: "Settings", href: "/settings", section: "Navigation" },
];

const ADMIN_ITEMS: CommandItem[] = [
  { label: "Users", href: "/admin/users", section: "Administration" },
];

export function CommandMenu({ role }: { role: UserRole }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo(
    () => (role === "admin" ? [...BASE_ITEMS, ...ADMIN_ITEMS] : BASE_ITEMS),
    [role]
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return items;
    return items.filter((item) =>
      item.label.toLowerCase().includes(term)
    );
  }, [items, query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setQuery("");
        setOpen((value) => !value);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const timeout = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(timeout);
  }, [open]);

  function openMenu() {
    setQuery("");
    setOpen(true);
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={openMenu}
        className="hidden h-8 w-56 justify-between gap-2 px-2.5 text-muted-foreground sm:inline-flex"
      >
        <span className="flex items-center gap-2">
          <Search className="size-3.5" aria-hidden="true" />
          Search…
        </span>
        <kbd className="rounded border border-border/60 bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
          Ctrl K
        </kbd>
      </Button>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={openMenu}
        aria-label="Open search"
        className="sm:hidden"
      >
        <Search className="size-4" aria-hidden="true" />
      </Button>

      {open ? (
        <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]">
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-slate-900/40"
            tabIndex={-1}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="relative w-full max-w-lg overflow-hidden rounded-xl border border-border/60 bg-popover text-popover-foreground shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-border/60 px-3">
              <Search
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search pages and actions…"
                className="h-11 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/70"
              />
              <kbd className="hidden rounded border border-border/60 bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline">
                Esc
              </kbd>
            </div>

            <div className="max-h-72 overflow-y-auto p-1.5">
              {filtered.length > 0 ? (
                <ul className="space-y-0.5">
                  {filtered.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between gap-3 rounded-md px-2.5 py-2 text-sm text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                        <span>{item.label}</span>
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          {item.section}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                  No results found.
                </p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border/60 px-3 py-2 text-[11px] text-muted-foreground">
              <span>Global search is coming soon.</span>
              <span className="flex items-center gap-1">
                <CornerDownLeft className="size-3" aria-hidden="true" />
                to open
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
