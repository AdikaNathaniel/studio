import { PageHeader } from "@/components/page-header";
import PestLogTable from "@/components/pest-log/pest-log-table";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function PestLogPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Pest Log"
        description="Review all saved pest identifications."
      />
      <Suspense fallback={<Skeleton className="h-96" />}>
        <PestLogTable />
      </Suspense>
    </div>
  );
}
