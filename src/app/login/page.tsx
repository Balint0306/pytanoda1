'use client';

import { PyLearnLogo } from '@/components/icons/pylearn-logo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Chrome } from 'lucide-react';
import Link from 'next/link';
import { getAuth, GoogleAuthProvider, signInWithRedirect, getRedirectResult } from 'firebase/auth';
import { useUser } from '@/firebase/auth/use-user';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useFirestore } from '@/firebase';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { EmailPasswordForm } from '@/components/pylearn/email-password-form';
import { Separator } from '@/components/ui/separator';

export default function LoginPage() {
  const { user, initialising } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const [isProcessingLogin, setIsProcessingLogin] = useState(true);

  useEffect(() => {
    if (initialising) {
      return;
    }
    
    if (user) {
        router.replace('/dashboard');
        return;
    }

    const processRedirect = async () => {
      try {
        const auth = getAuth();
        const result = await getRedirectResult(auth);
        
        if (result && result.user) {
          const loggedInUser = result.user;
          const userRef = doc(firestore, "users", loggedInUser.uid);
          await setDoc(userRef, {
              name: loggedInUser.displayName,
              email: loggedInUser.email,
              photoURL: loggedInUser.photoURL,
              lastLogin: serverTimestamp()
          }, { merge: true });
          router.replace('/dashboard');
        } else {
          setIsProcessingLogin(false);
        }
      } catch (error) {
        console.error("Error during sign-in redirect:", error);
        setIsProcessingLogin(false);
      }
    };
    
    processRedirect();

  }, [initialising, user, firestore, router]);


  const handleGoogleSignIn = () => {
    setIsProcessingLogin(true);
    const auth = getAuth();
    const provider = new GoogleAuthProvider();
    signInWithRedirect(auth, provider);
  };

  if (isProcessingLogin) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-secondary/40 p-4">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="mt-4 text-muted-foreground">Bejelentkezés feldolgozása...</p>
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
          <CardTitle className="text-2xl font-headline">Fiók</CardTitle>
          <CardDescription>
            Jelentkezz be vagy regisztrálj a haladásod mentéséhez!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <EmailPasswordForm />
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                    Vagy
                    </span>
                </div>
            </div>
            <Button onClick={handleGoogleSignIn} className="w-full" size="lg" variant="outline">
                <Chrome className="mr-2 h-5 w-5" />
                Folytatás Google fiókkal
            </Button>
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
