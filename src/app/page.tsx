import { PageHeader } from "@/components/page-header";
import HealthCards from "@/components/dashboard/health-cards";
import RecentAlerts from "@/components/dashboard/recent-alerts";
import BirdActivityPredictor from "@/components/dashboard/bird-activity-predictor";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Dashboard" description="An overview of your farm's health and recent activity." />
      <div className="grid gap-6">
        <Suspense fallback={<Skeleton className="h-24" />}>
          <HealthCards />
        </Suspense>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
             <Suspense fallback={<Skeleton className="h-96" />}>
              <BirdActivityPredictor />
            </Suspense>
          </div>
          <div className="lg:col-span-2">
            <Suspense fallback={<Skeleton className="h-96" />}>
              <RecentAlerts />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
