import { FileWarning, RefreshCw, TrendingUp, Users } from "lucide-react";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { MetricCard } from "@/components/dashboard/metric-card";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { RevenueCard } from "@/components/dashboard/revenue-card";
import { requireProfile } from "@/lib/auth/guards";
import { getDashboardMetrics } from "@/lib/data/dashboard";
import { formatCurrency, formatNumber } from "@/lib/format";

export const metadata = {
  title: "Overview",
};

export const instant = false;

export default async function Page() {
  const [profile, metrics] = await Promise.all([
    requireProfile(),
    getDashboardMetrics(),
  ]);

  const firstName = profile.full_name?.trim().split(/\s+/)[0];

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Overview
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {firstName ? `Welcome back, ${firstName}.` : "Welcome back."} Here
            is how your business is performing.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Quick actions
          </span>
          <QuickActions />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Monthly recurring revenue"
          value={formatCurrency(metrics.mrr, metrics.currency)}
          hint="Normalized from active subscriptions"
          icon={TrendingUp}
          accent
        />
        <MetricCard
          label="Active subscriptions"
          value={formatNumber(metrics.activeSubscriptions)}
          hint="Currently active subscriptions"
          icon={RefreshCw}
        />
        <MetricCard
          label="Total customers"
          value={formatNumber(metrics.totalCustomers)}
          hint="All customers in your workspace"
          icon={Users}
        />
        <MetricCard
          label="Pending / overdue invoices"
          value={formatNumber(metrics.pendingInvoices)}
          hint="Sent or overdue invoices"
          icon={FileWarning}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueCard />
        </div>
        <div className="lg:col-span-1">
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
