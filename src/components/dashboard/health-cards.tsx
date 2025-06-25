import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockNodes } from "@/lib/mock-data";
import { HardDrive, CheckCircle, XCircle, BatteryWarning } from "lucide-react";

export default function HealthCards() {
  const totalNodes = mockNodes.length;
  const activeNodes = mockNodes.filter(n => n.status === 'active').length;
  const offlineNodes = totalNodes - activeNodes;
  const lowBatteryNodes = mockNodes.filter(n => n.battery < 20).length;

  const stats = [
    { title: "Total Nodes", value: totalNodes, icon: HardDrive },
    { title: "Active Nodes", value: activeNodes, icon: CheckCircle },
    { title: "Offline Nodes", value: offlineNodes, icon: XCircle },
    { title: "Low Battery", value: lowBatteryNodes, icon: BatteryWarning },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
