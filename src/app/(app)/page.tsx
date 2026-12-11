import { CheckCircle2, Circle, LayoutDashboard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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

interface StatusRowProps {
  title: string;
  description: string;
  status: "complete" | "upcoming";
}

function StatusRow({ title, description, status }: StatusRowProps) {
  const complete = status === "complete";

  return (
    <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <div className="flex items-start gap-3">
        {complete ? (
          <CheckCircle2
            className="mt-0.5 size-4 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
        ) : (
          <Circle
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
        )}
        <div>
          <p className="text-sm font-medium text-foreground">{title}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <Badge
        variant={complete ? "success" : "outline"}
        className="shrink-0 self-start"
      >
        {complete ? "Completed" : "Upcoming"}
      </Badge>
    </div>
  );
}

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
            Business metrics will appear here as customers, products, plans and
            subscriptions are added in upcoming sections.
          </p>
        </CardContent>
      </Card>

      <section aria-labelledby="project-status-heading">
        <h2
          id="project-status-heading"
          className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          Project status
        </h2>
        <Card className="mt-3">
          <CardContent className="divide-y divide-border/60 p-0">
            <StatusRow
              status="complete"
              title="Section 01 — Foundation"
              description="Light design system with an indigo accent, reusable UI primitives, Supabase client configuration and the application shell."
            />
            <StatusRow
              status="complete"
              title="Section 02 — Authentication & RBAC"
              description="Supabase profiles schema with RLS, login, registration and password reset flows, role guards for admin, staff and customer, customer portal isolation at /portal, and admin staff management at /admin/users."
            />
            <StatusRow
              status="upcoming"
              title="Section 03+ — Business modules"
              description="Customers, products, plans, subscriptions, invoices, payments and reporting."
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
