import { PageHeader } from "@/components/page-header";
import PestIdentifier from "@/components/pest-identification/pest-identifier";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function PestIdentificationPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Pest Identification"
        description="Upload a photo of a potential pest to get an AI-powered identification and analysis."
      />
      <Suspense fallback={<Skeleton className="h-96" />}>
        <PestIdentifier />
      </Suspense>
    </div>
  );
}
