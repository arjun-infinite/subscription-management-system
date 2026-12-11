import { Tag } from "lucide-react";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata = {
  title: "Discounts",
};

export default function DiscountsPage() {
  return (
    <PagePlaceholder
      title="Discounts"
      description="Offer coupon codes and promotional pricing to your customers."
      actionLabel="New discount"
      icon={Tag}
      emptyTitle="No discounts yet"
      emptyDescription="Create a discount code to apply a percentage or fixed amount off a plan."
      note="Discount and coupon management arrives in an upcoming section."
    />
  );
}
