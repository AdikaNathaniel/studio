'use client';

import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw, Wifi, Thermometer, HeartPulse, Clock } from 'lucide-react';
import type { ChartConfig } from "@/components/ui/chart";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { cn } from '@/lib/utils';
import React from 'react';
import Link from 'next/link';

const chartData = [
  { hour: '02', activity: 75 },
  { hour: '04', activity: 90 },
  { hour: '06', activity: 20 },
  { hour: '08', activity: 60 },
  { hour: '10', activity: 70 },
  { hour: '12', activity: 80 },
  { hour: '14', activity: 65 },
  { hour: '16', activity: 72 },
  { hour: '18', activity: 85 },
  { hour: '20', activity: 78 },
  { hour: '22', activity: 70 },
  { hour: '24', activity: 60 },
];

const chartConfig = {
  activity: {
    label: "Activity",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

function ActivityChart() {
  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle>Activity Chart</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
            <XAxis dataKey="hour" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} domain={[0, 100]} />
            <Tooltip
              cursor={{
                stroke: "hsl(var(--border))",
                strokeWidth: 1,
                fill: "hsl(var(--background))",
                radius: 4,
              }}
              content={<ChartTooltipContent indicator="dot" hideLabel />}
            />
            <Area
              type="monotone"
              dataKey="activity"
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorActivity)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

function StatCard({ href, title, value, icon: Icon, details, colorClass, gradientClass }: { href?: string, title: string, value: string, icon: React.ElementType, details?: React.ReactNode, colorClass?: string, gradientClass?: string }) {
  const content = (
    <Card className={cn("text-primary-foreground h-full", colorClass, gradientClass, href && "transition-all hover:ring-2 hover:ring-ring")}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-6 w-6 text-primary-foreground/80" />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
        {details && <div className="text-xs text-primary-foreground/80">{details}</div>}
      </CardContent>
    </Card>
  );
  
  if (href) {
    return (
      <Link href={href}>
        {content}
      </Link>
    );
  }

  return content;
}

function QuickActions() {
    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
                <Button variant="secondary" className="h-12 text-base" asChild>
                    <Link href="/alerts">Alerts</Link>
                </Button>
                <Button variant="secondary" className="h-12 text-base" asChild>
                    <Link href="/logs">Report</Link>
                </Button>
            </div>
        </div>
    )
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <Button variant="ghost" size="icon">
          <RefreshCw className="h-6 w-6" />
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <StatCard 
            href="/nodes"
            title="Active Nodes" 
            value="10" 
            icon={Wifi} 
            details={
                <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-green-400"></span>4</div>
                    <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-yellow-400"></span>2</div>
                    <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400"></span>2</div>
                </div>
            }
            colorClass="bg-primary"
        />
        <StatCard 
            title="Weather" 
            value="35°C" 
            icon={Thermometer}
            gradientClass="bg-gradient-to-br from-yellow-500 to-purple-600"
        />
        <StatCard 
            href="/logs"
            title="System Health" 
            value="89%" 
            icon={HeartPulse} 
            details={
                <div className="flex items-center gap-1.5 mt-2">
                    <span className="h-2 w-2 rounded-full bg-green-400"></span>
                    <span>OK</span>
                </div>
            }
            colorClass="bg-primary"
        />
        <StatCard 
            href="/alerts"
            title="Last Activity" 
            value="00:00" 
            icon={Clock} 
            colorClass="bg-primary"
        />
      </div>
      
      <QuickActions />

      <ActivityChart />
    </div>
  );
}
