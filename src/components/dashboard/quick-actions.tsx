import Link from "next/link";
import {
  FileText,
  Layers,
  RefreshCw,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuickAction {
  label: string;
  href: string;
  icon: LucideIcon;
}

const ACTIONS: QuickAction[] = [
  { label: "New customer", href: "/customers", icon: UserPlus },
  { label: "Create plan", href: "/plans", icon: Layers },
  { label: "New subscription", href: "/subscriptions", icon: RefreshCw },
  { label: "Create invoice", href: "/invoices", icon: FileText },
];

export function QuickActions() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {ACTIONS.map((action) => {
        const Icon = action.icon;
        return (
          <Link
            key={action.href}
            href={action.href}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-8 gap-1.5"
            )}
          >
            <Icon className="size-3.5" aria-hidden="true" />
            {action.label}
          </Link>
        );
      })}
    </div>
  );
}
