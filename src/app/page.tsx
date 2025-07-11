
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

function LoadingScreen() {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background">
        <div className="flex items-center gap-4 mb-4">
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

export default function LandingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If the user is already logged in, redirect them straight to the dashboard.
    if (!loading && user) {
      router.replace('/dashboard');
    }
  }, [user, loading, router]);

  // While checking auth status, or if the user is found, show a loader
  // This covers the time it takes to check auth AND the time it takes to redirect.
  if (loading || user) {
    return <LoadingScreen />;
  }
  
  // If not loading and no user, show the landing page.
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen text-white bg-black">
      {/* Background Image */}
      <Image
        src="https://placehold.co/1920x1080.png"
        alt="A beautiful farm at sunrise"
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 z-0 opacity-40"
        data-ai-hint="farm sunrise"
        priority // Ensures the image loads first
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center p-4">
        <div className="flex items-center gap-4 mb-4">
           <svg
            width="80"
            height="80"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M16 0L29.8564 8V24L16 32L2.14359 24V8L16 0Z" fill="url(#paint0_linear_landing)" />
            <path d="M16 3.0641L27.7128 9.5V22.5L16 28.9359L4.28718 22.5V9.5L16 3.0641Z" fill="url(#paint1_linear_landing)" />
            <path d="M16 5.89744L25.5692 11V21L16 26.1026L6.43077 21V11L16 5.89744Z" fill="url(#paint2_linear_landing)" />
            <path d="M16 8.73077L22.2564 12.25V19.75L16 23.2692L9.74359 19.75V12.25L16 8.73077Z" fill="url(#paint3_linear_landing)" />
            <defs>
                <linearGradient id="paint0_linear_landing" x1="16" y1="0" x2="16" y2="32" gradientUnits="userSpaceOnUse"><stop stopColor="hsl(var(--primary))" /><stop offset="1" stopColor="hsl(var(--primary) / 0.7)" /></linearGradient>
                <linearGradient id="paint1_linear_landing" x1="16" y1="3.0641" x2="16" y2="28.9359" gradientUnits="userSpaceOnUse"><stop stopColor="#2D295D" /><stop offset="1" stopColor="#252159" /></linearGradient>
                <linearGradient id="paint2_linear_landing" x1="16" y1="5.89744" x2="16" y2="26.1026" gradientUnits="userSpaceOnUse"><stop stopColor="hsl(var(--primary))" /><stop offset="1" stopColor="hsl(var(--primary) / 0.7)" /></linearGradient>
                <linearGradient id="paint3_linear_landing" x1="16" y1="8.73077" x2="16" y2="23.2692" gradientUnits="userSpaceOnUse"><stop stopColor="#2D295D" /><stop offset="1" stopColor="#252159" /></linearGradient>
            </defs>
          </svg>
          <h1 className="text-5xl font-bold tracking-tight">Farm Sentinel</h1>
        </div>
        <p className="max-w-xl mt-4 mb-8 text-lg text-slate-300">
          Your intelligent partner in agriculture. Monitor node health, predict bird activity, and protect your crops with advanced IoT and AI technology.
        </p>
        <div className="flex gap-4">
          <Button asChild size="lg">
            <Link href="/signin">Sign In</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
