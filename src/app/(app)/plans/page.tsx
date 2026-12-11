import { Layers } from "lucide-react";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata = {
  title: "Plans",
};

export default function PlansPage() {
  return (
    <PagePlaceholder
      title="Plans"
      description="Set up pricing tiers, billing intervals and included features."
      actionLabel="New plan"
      icon={Layers}
      emptyTitle="No plans yet"
      emptyDescription="Define a plan with a price and billing interval to start selling subscriptions."
      note="Plan and pricing management arrives in an upcoming section."
    />
  );
}
