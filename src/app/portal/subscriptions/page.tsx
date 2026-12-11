import { RefreshCw } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "Subscriptions",
};

export default function PortalSubscriptionsPage() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Subscriptions
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review the plans and products attached to your account.
        </p>
      </div>

      <Card className="border-dashed bg-muted/20">
        <CardHeader className="items-center pb-0 text-center">
          <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <RefreshCw className="size-6" aria-hidden="true" />
          </div>
          <CardTitle className="text-base">No active subscriptions</CardTitle>
          <CardDescription className="max-w-md text-center">
            When a plan is assigned to your account, you will be able to see its
            status, renewal date and billing interval here.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Self-serve subscription management arrives in an upcoming section.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
