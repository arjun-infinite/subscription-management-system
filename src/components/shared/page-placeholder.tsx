import Link from "next/link";
import { Plus, type LucideIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface PagePlaceholderProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  icon: LucideIcon;
  emptyTitle: string;
  emptyDescription: string;
  note?: string;
}

export function PagePlaceholder({
  title,
  description,
  actionLabel,
  actionHref = "?new=1",
  icon: Icon,
  emptyTitle,
  emptyDescription,
  note,
}: PagePlaceholderProps) {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        {actionLabel ? (
          <Link
            href={actionHref}
            className={cn(buttonVariants(), "self-start sm:self-auto")}
          >
            <Plus className="size-4" aria-hidden="true" />
            {actionLabel}
          </Link>
        ) : null}
      </div>

      <Card className="border-dashed bg-muted/20">
        <CardHeader className="items-center pb-0 text-center">
          <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Icon className="size-6" aria-hidden="true" />
          </div>
          <CardTitle className="text-base">{emptyTitle}</CardTitle>
          <CardDescription className="max-w-md text-center">
            {emptyDescription}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            {note ?? "This area will be wired up in an upcoming section."}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
