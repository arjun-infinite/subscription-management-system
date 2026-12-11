import { ReceiptText } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "Customer portal",
};

export default function PortalPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Your portal
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View and manage your subscriptions, invoices and payments.
        </p>
      </div>

      <Card className="border-dashed bg-muted/20">
        <CardHeader className="items-center pb-0 text-center">
          <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <ReceiptText className="size-6" aria-hidden="true" />
          </div>
          <CardTitle className="text-base">No subscriptions yet</CardTitle>
          <CardDescription className="max-w-md text-center">
            When your account is set up with a subscription, your billing
            details and invoices will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Subscription and billing features arrive in upcoming sections.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
