import { Settings } from "lucide-react";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <PagePlaceholder
      title="Settings"
      description="Manage your workspace, billing defaults and notification preferences."
      actionLabel="Update settings"
      actionHref="?edit=1"
      icon={Settings}
      emptyTitle="Settings are coming soon"
      emptyDescription="Workspace configuration, tax details and notification preferences will live here."
      note="Workspace settings arrive in an upcoming section."
    />
  );
}
