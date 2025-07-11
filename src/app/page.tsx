
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { PageHeader } from "@/components/page-header";
import HealthCards from "@/components/dashboard/health-cards";
import RecentAlerts from "@/components/dashboard/recent-alerts";
import ActivitySlideshow from "@/components/dashboard/activity-slideshow";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2 } from 'lucide-react';

function SplashScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <div className="flex items-center gap-4 mb-4 animate-pulse">
        <svg
          width="64"
          height="64"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M16 0L29.8564 8V24L16 32L2.14359 24V8L16 0Z" fill="url(#paint0_linear_splash)" />
          <path d="M16 3.0641L27.7128 9.5V22.5L16 28.9359L4.28718 22.5V9.5L16 3.0641Z" fill="url(#paint1_linear_splash)" />
          <path d="M16 5.89744L25.5692 11V21L16 26.1026L6.43077 21V11L16 5.89744Z" fill="url(#paint2_linear_splash)" />
          <path d="M16 8.73077L22.2564 12.25V19.75L16 23.2692L9.74359 19.75V12.25L16 8.73077Z" fill="url(#paint3_linear_splash)" />
          <defs>
            <linearGradient id="paint0_linear_splash" x1="16" y1="0" x2="16" y2="32" gradientUnits="userSpaceOnUse"><stop stopColor="#00A99D" /><stop offset="1" stopColor="#00E5D7" /></linearGradient>
            <linearGradient id="paint1_linear_splash" x1="16" y1="3.0641" x2="16" y2="28.9359" gradientUnits="userSpaceOnUse"><stop stopColor="#2D295D" /><stop offset="1" stopColor="#252159" /></linearGradient>
            <linearGradient id="paint2_linear_splash" x1="16" y1="5.89744" x2="16" y2="26.1026" gradientUnits="userSpaceOnUse"><stop stopColor="#00A99D" /><stop offset="1" stopColor="#00E5D7" /></linearGradient>
            <linearGradient id="paint3_linear_splash" x1="16" y1="8.73077" x2="16" y2="23.2692" gradientUnits="userSpaceOnUse"><stop stopColor="#2D295D" /><stop offset="1" stopColor="#252159" /></linearGradient>
          </defs>
        </svg>
        <h1 className="text-4xl font-bold text-primary">Farm Sentinel</h1>
      </div>
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );
}


export default function DashboardOrSplash() {
  const { user, loading } = useAuth();
  const [showSplash, setShowSplash] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        if (!user) {
          router.push('/signin');
        } else {
          setShowSplash(false);
        }
      }, 2000); // show splash for 2 seconds

      return () => clearTimeout(timer);
    }
  }, [loading, user, router]);

  if (loading || showSplash) {
    return <SplashScreen />;
  }

  if (!user) {
    // This case is mostly handled by the redirect, but as a fallback
    return <SplashScreen />;
  }

  // If user is logged in, show the dashboard
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Dashboard"
        description="An overview of your farm's status and bird activity."
      />

      <Suspense fallback={<Skeleton className="h-24 w-full" />}>
        <HealthCards />
      </Suspense>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Suspense fallback={<Skeleton className="h-[400px] w-full" />}>
            <ActivitySlideshow />
          </Suspense>
        </div>
        <Suspense fallback={<Skeleton className="h-[400px] w-full" />}>
          <RecentAlerts />
        </Suspense>
      </div>
    </div>
  );
}
