import { RefreshCw } from "lucide-react";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata = {
  title: "Subscriptions",
};

export default function SubscriptionsPage() {
  return (
    <PagePlaceholder
      title="Subscriptions"
      description="Track active, trialing and cancelled subscriptions in one place."
      actionLabel="New subscription"
      icon={RefreshCw}
      emptyTitle="No subscriptions yet"
      emptyDescription="Assign a plan to a customer to start tracking recurring billing."
      note="Subscription lifecycle management arrives in an upcoming section."
    />
  );
}
