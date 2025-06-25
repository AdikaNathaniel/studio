import { PageHeader } from "@/components/page-header";
import BirdDetectionFrequencyChart from "@/components/activity/bird-detection-frequency-chart";
import NodeActivationChart from "@/components/activity/node-activation-chart";
import DeterrentResponseChart from "@/components/activity/deterrent-response-chart";
import FalseAlertRateChart from "@/components/activity/false-alert-rate-chart";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ActivityPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Activity Monitoring"
        description="Analyze bird activity and system performance with detailed charts."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Bird Detection Frequency</CardTitle>
            <CardDescription>Detections per hour over the last 24 hours.</CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<Skeleton className="h-64" />}>
              <BirdDetectionFrequencyChart />
            </Suspense>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Node Activation Count</CardTitle>
            <CardDescription>Activations per node in the last 24 hours.</CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<Skeleton className="h-64" />}>
              <NodeActivationChart />
            </Suspense>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Deterrent Response Log</CardTitle>
            <CardDescription>System responses over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<Skeleton className="h-64" />}>
              <DeterrentResponseChart />
            </Suspense>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>False Alert Rate</CardTitle>
            <CardDescription>System accuracy over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<Skeleton className="h-64" />}>
              <FalseAlertRateChart />
            </Suspense>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
