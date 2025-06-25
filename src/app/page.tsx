'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RefreshCw, Wifi, Thermometer, HeartPulse, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';
import Link from 'next/link';
import ActivitySlideshow from '@/components/dashboard/activity-slideshow';
import { mockNodes } from '@/lib/mock-data';

function StatCard({ href, title, value, icon: Icon, details, colorClass, gradientClass }: { href?: string, title: string, value: string, icon: React.ElementType, details?: React.ReactNode, colorClass?: string, gradientClass?: string }) {
  const content = (
    <Card className={cn("text-primary-foreground h-full", colorClass, gradientClass, href && "transition-all hover:ring-2 hover:ring-ring")}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-6 w-6 text-primary-foreground/80" />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
        {details && <div className="text-base text-primary-foreground/90">{details}</div>}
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
  const activeNodesCount = mockNodes.filter(n => n.status === 'active').length;
  const okNodesCount = mockNodes.filter(n => n.health === 'ok').length;
  const warningNodesCount = mockNodes.filter(n => n.health === 'warning').length;
  const errorNodesCount = mockNodes.filter(n => n.health === 'error').length;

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
            value={activeNodesCount.toString()}
            icon={Wifi} 
            details={
                <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-green-600"></span>{okNodesCount}</div>
                    <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-yellow-500"></span>{warningNodesCount}</div>
                    <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-red-600"></span>{errorNodesCount}</div>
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
                    <span className="h-2 w-2 rounded-full bg-green-600"></span>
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

      <ActivitySlideshow />
    </div>
  );
}
