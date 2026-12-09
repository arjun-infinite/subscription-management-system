import { LayoutDashboard } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "Overview",
};

export default function Page() {
  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Welcome to your Brightloop workspace.
        </p>
      </div>

      <Card className="border-dashed bg-muted/20">
        <CardHeader className="items-center pb-0 text-center">
          <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <LayoutDashboard className="size-6" aria-hidden="true" />
          </div>
          <CardTitle className="text-base">No data yet</CardTitle>
          <CardDescription className="max-w-md text-center">
            Connect your Supabase project and start adding customers, products
            and plans. Your business overview will appear here once there is
            data to show.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            This foundation section sets up the application shell and design
            system. Business modules arrive in upcoming sections.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
