'use client';

import { PyLearnLogo } from '@/components/icons/pylearn-logo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Chrome } from 'lucide-react';
import Link from 'next/link';
import { getAuth, GoogleAuthProvider, signInWithRedirect } from 'firebase/auth';
import { useUser } from '@/firebase/auth/use-user';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const { user, initialising } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!initialising && user) {
      router.replace('/dashboard');
    }
  }, [initialising, user, router]);


  const handleGoogleSignIn = () => {
    const auth = getAuth();
    const provider = new GoogleAuthProvider();
    signInWithRedirect(auth, provider);
  };

  if (initialising || user) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-secondary/40 p-4">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
    );
  }


  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary/40 p-4">
        <div className="absolute top-4 left-4">
            <Link href="/" className="flex items-center gap-2 text-foreground/80 hover:text-foreground">
                <PyLearnLogo className="w-8 h-8 text-primary" />
                <span className="font-headline text-2xl font-bold">
                PyTanoda
                </span>
            </Link>
        </div>

      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">Bejelentkezés</CardTitle>
          <CardDescription>
            Jelentkezz be a haladásod mentéséhez!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <Button onClick={handleGoogleSignIn} className="w-full" size="lg">
                <Chrome className="mr-2 h-5 w-5" />
                Bejelentkezés Google fiókkal
            </Button>
          </div>
        </CardContent>
      </Card>
       <p className="mt-4 text-center text-sm text-muted-foreground">
        Folytatás vendégként?{' '}
        <Link href="/" className="underline hover:text-primary">
          Vissza a főoldalra
        </Link>
      </p>
    </div>
  );
}
