import { createClient } from "@/lib/supabase/server";
import type { BillingInterval } from "@/types/database.types";

export interface DashboardMetrics {
  mrr: number;
  activeSubscriptions: number;
  totalCustomers: number;
  pendingInvoices: number;
  currency: string;
}

export const EMPTY_DASHBOARD_METRICS: DashboardMetrics = {
  mrr: 0,
  activeSubscriptions: 0,
  totalCustomers: 0,
  pendingInvoices: 0,
  currency: "USD",
};

const MONTHLY_MULTIPLIER: Record<BillingInterval, number> = {
  weekly: 52 / 12,
  monthly: 1,
  quarterly: 1 / 3,
  yearly: 1 / 12,
};

function toMonthlyAmount(price: number, interval: BillingInterval): number {
  return price * (MONTHLY_MULTIPLIER[interval] ?? 1);
}

/**
 * Loads the headline dashboard metrics on the server. Every query is defensive:
 * if the business tables do not exist yet (or RLS/board state returns an error)
 * the metric falls back to zero instead of throwing.
 */
export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  try {
    const supabase = await createClient();

    const [customersResult, invoicesResult, subscriptionsResult] =
      await Promise.all([
        supabase.from("customers").select("id", { count: "exact", head: true }),
        supabase
          .from("invoices")
          .select("id", { count: "exact", head: true })
          .in("status", ["sent", "overdue"]),
        supabase
          .from("subscriptions")
          .select("plan_id")
          .eq("status", "active"),
      ]);

    const totalCustomers = customersResult.error
      ? 0
      : customersResult.count ?? 0;

    const pendingInvoices = invoicesResult.error
      ? 0
      : invoicesResult.count ?? 0;

    const activeSubscriptions =
      subscriptionsResult.error || !subscriptionsResult.data
        ? 0
        : subscriptionsResult.data.length;

    let mrr = 0;

    const planIds = Array.from(
      new Set(
        (subscriptionsResult.data ?? [])
          .map((subscription) => subscription.plan_id)
          .filter((planId): planId is string => Boolean(planId))
      )
    );

    if (planIds.length > 0) {
      const plansResult = await supabase
        .from("plans")
        .select("id, price, billing_interval")
        .in("id", planIds);

      if (!plansResult.error && plansResult.data) {
        const pricesById = new Map(
          plansResult.data.map((plan) => [
            plan.id,
            toMonthlyAmount(Number(plan.price), plan.billing_interval),
          ])
        );

        for (const subscription of subscriptionsResult.data ?? []) {
          if (!subscription.plan_id) continue;
          mrr += pricesById.get(subscription.plan_id) ?? 0;
        }
      }
    }

    return {
      mrr,
      activeSubscriptions,
      totalCustomers,
      pendingInvoices,
      currency: "USD",
    };
  } catch {
    return EMPTY_DASHBOARD_METRICS;
  }
}
