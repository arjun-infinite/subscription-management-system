import { FileText } from "lucide-react";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata = {
  title: "Invoices",
};

export default function InvoicesPage() {
  return (
    <PagePlaceholder
      title="Invoices"
      description="Create, send and reconcile invoices for your customers."
      actionLabel="New invoice"
      icon={FileText}
      emptyTitle="No invoices yet"
      emptyDescription="Invoices you generate for subscriptions will appear here with their status."
      note="Invoicing arrives in an upcoming section."
    />
  );
}
