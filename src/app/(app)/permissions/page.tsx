import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function PermissionPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Exit Permission Management"
        description="Create and manage exit permissions for trucks."
        actions={
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Permission
          </Button>
        }
      />
      <div className="flex items-center justify-center rounded-lg border border-dashed h-96">
        <p className="text-muted-foreground">Permission data table will be displayed here.</p>
      </div>
    </div>
  );
}
