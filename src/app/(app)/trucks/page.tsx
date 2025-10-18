import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function TruckPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Truck Management"
        description="Manage truck records for your company."
        actions={
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Truck
          </Button>
        }
      />
      <div className="flex items-center justify-center rounded-lg border border-dashed h-96">
        <p className="text-muted-foreground">Truck data table will be displayed here.</p>
      </div>
    </div>
  );
}
