import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function EmployeePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Employee Management"
        description="Manage employee records for your company."
        actions={
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Employee
          </Button>
        }
      />
      <div className="flex items-center justify-center rounded-lg border border-dashed h-96">
        <p className="text-muted-foreground">Employee data table will be displayed here.</p>
      </div>
    </div>
  );
}
