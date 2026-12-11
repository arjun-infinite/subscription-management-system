import { Package } from "lucide-react";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return (
    <PagePlaceholder
      title="Products"
      description="Organize the products you sell and the plans that belong to them."
      actionLabel="New product"
      icon={Package}
      emptyTitle="No products yet"
      emptyDescription="Create a product to group related plans and pricing together."
      note="Product management arrives in an upcoming section."
    />
  );
}
