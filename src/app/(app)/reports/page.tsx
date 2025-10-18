import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function ReportPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reporting & Analytics"
        description="Generate reports on access logs."
        actions={
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export to CSV
          </Button>
        }
      />
      <div className="flex items-center justify-center rounded-lg border border-dashed h-96">
        <p className="text-muted-foreground">Reports and analytics will be displayed here.</p>
      </div>
    </div>
  );
}
