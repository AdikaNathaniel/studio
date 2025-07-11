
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
    <div className="flex flex-col h-screen bg-background text-white p-6">
      <div className="flex-grow flex flex-col justify-center">
        <div className="grid grid-cols-2 gap-2 mb-8">
            <Image
                src="https://placehold.co/400x400.png"
                width={200}
                height={200}
                alt="Agriculture technology"
                className="rounded-lg border-2 border-primary/50"
                data-ai-hint="agriculture technology"
            />
            <Image
                src="https://placehold.co/400x400.png"
                width={200}
                height={200}
                alt="Wheat analysis"
                className="rounded-lg border-2 border-blue-500/50"
                data-ai-hint="wheat analysis"
            />
            <Image
                src="https://placehold.co/400x400.png"
                width={200}
                height={200}
                alt="Farmer with tablet"
                className="rounded-lg border-2 border-blue-500/50"
                data-ai-hint="farmer tablet"
            />
            <Image
                src="https://placehold.co/400x400.png"
                width={200}
                height={200}
                alt="Smart farm"
                className="rounded-lg border-2 border-primary/50"
                data-ai-hint="smart farm"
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
        <Button asChild variant="outline" size="lg" className="border-blue-500 text-white hover:bg-blue-500/10 hover:text-white font-bold py-6 rounded-xl">
            <Link href="/signup">Create an account</Link>
        </Button>
      </div>
    </div>
  );
}
