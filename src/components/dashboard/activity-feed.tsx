"use client";

import { useState } from "react";
import { Activity, CalendarClock } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "activity", label: "Recent activity", icon: Activity },
  { id: "renewals", label: "Upcoming renewals", icon: CalendarClock },
] as const;

type TabId = (typeof TABS)[number]["id"];

const EMPTY_STATE: Record<
  TabId,
  { title: string; description: string }
> = {
  activity: {
    title: "No activity yet",
    description:
      "Customer, subscription and billing events will appear here as your team works.",
  },
  renewals: {
    title: "No upcoming renewals",
    description:
      "Subscriptions approaching their next billing date will be listed here.",
  },
};

export function ActivityFeed() {
  const [tab, setTab] = useState<TabId>("activity");
  const empty = EMPTY_STATE[tab];
  const ActiveIcon = tab === "activity" ? Activity : CalendarClock;

  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="border-b border-border/60 pb-0">
        <div role="tablist" aria-label="Dashboard feed" className="flex gap-1">
          {TABS.map((item) => {
            const Icon = item.icon;
            const selected = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTab(item.id)}
                className={cn(
                  "-mb-px flex items-center gap-1.5 border-b-2 px-2 pb-2.5 pt-1 text-xs font-medium transition-colors",
                  selected
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
        <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <ActiveIcon className="size-5" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-foreground">{empty.title}</p>
        <p className="max-w-xs text-xs text-muted-foreground">
          {empty.description}
        </p>
      </CardContent>
    </Card>
  );
}
