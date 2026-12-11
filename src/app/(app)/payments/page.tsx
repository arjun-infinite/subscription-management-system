import { CreditCard } from "lucide-react";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata = {
  title: "Payments",
};

export default function PaymentsPage() {
  return (
    <PagePlaceholder
      title="Payments"
      description="Record payments and keep an eye on failed or refunded charges."
      actionLabel="Record payment"
      icon={CreditCard}
      emptyTitle="No payments yet"
      emptyDescription="Payments applied to your invoices will be listed here."
      note="Payment tracking and reconciliation arrives in an upcoming section."
    />
  );
}
