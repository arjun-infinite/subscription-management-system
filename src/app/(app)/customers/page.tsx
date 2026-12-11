import { Users } from "lucide-react";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata = {
  title: "Customers",
};

export default function CustomersPage() {
  return (
    <PagePlaceholder
      title="Customers"
      description="Manage the people and companies subscribed to your products."
      actionLabel="New customer"
      icon={Users}
      emptyTitle="No customers yet"
      emptyDescription="Add your first customer to start creating subscriptions and invoices."
      note="Customer management arrives in an upcoming section."
    />
  );
}
