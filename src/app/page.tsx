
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
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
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
  if (loading || user) {
    return <LoadingScreen />;
  }
  
  // If not loading and no user, show the landing page.
  return (
    <div className="flex flex-col h-screen bg-background text-foreground p-6">
      <div className="flex-grow flex flex-col justify-center items-center">
        <div className="w-full max-w-md mb-8">
            <Image
                src="https://placehold.co/600x400.png"
                width={600}
                height={400}
                priority
                alt="A drone flying over a farm, representing smart agriculture technology."
                className="rounded-lg border-2 border-primary/50 w-full h-auto"
                data-ai-hint="smart farm drone"
            />
        </div>

        <div className="text-center">
            <h1 className="text-4xl font-bold mb-2">Get Started</h1>
            <p className="text-muted-foreground mb-10">
                Protect Your farm anywhere and all the time.
            </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 rounded-xl">
            <Link href="/signin">Sign In</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="border-primary text-primary-foreground hover:bg-primary/10 font-bold py-6 rounded-xl">
            <Link href="/signup">Create an account</Link>
        </Button>
      </div>
    </div>
  );
}
