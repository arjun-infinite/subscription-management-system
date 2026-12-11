"use client";

import { useState } from "react";
import { BarChart3 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const RANGES = [
  { id: "7d", label: "7d" },
  { id: "30d", label: "30d" },
  { id: "90d", label: "90d" },
  { id: "12m", label: "12m" },
] as const;

type Range = (typeof RANGES)[number]["id"];

const RANGE_LABEL: Record<Range, string> = {
  "7d": "the last 7 days",
  "30d": "the last 30 days",
  "90d": "the last 90 days",
  "12m": "the last 12 months",
};

export function RevenueCard() {
  const [range, setRange] = useState<Range>("30d");

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <CardTitle className="text-base">
              Revenue &amp; subscription growth
            </CardTitle>
            <CardDescription>
              Monthly recurring revenue and subscriber trends.
            </CardDescription>
          </div>
          <div
            role="group"
            aria-label="Select timeframe"
            className="inline-flex items-center rounded-lg border border-border/60 bg-muted/40 p-0.5"
          >
            {RANGES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setRange(item.id)}
                aria-pressed={range === item.id}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  range === item.id
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border/70 bg-muted/10">
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-center gap-2 px-6 text-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <BarChart3 className="size-5" aria-hidden="true" />
            </span>
            <p className="text-sm font-medium text-foreground">
              No revenue data yet
            </p>
            <p className="max-w-sm text-xs text-muted-foreground">
              Revenue over {RANGE_LABEL[range]} will appear once subscriptions
              and invoices are recorded.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
