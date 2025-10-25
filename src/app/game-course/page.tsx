
'use client';

import { PyLearnLogo } from '@/components/icons/pylearn-logo';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useUser } from '@/firebase/auth/use-user';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function GameCoursePage() {
  const { user, initialising, signOut } = useUser();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-secondary/40">
      <header className="bg-background border-b sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-between p-4">
          <Link href="/" className="flex items-center gap-2">
            <PyLearnLogo className="w-8 h-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-foreground">
              PyTanoda
            </span>
          </Link>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <p className="text-sm text-muted-foreground hidden sm:block">{user.email}</p>
                <Button variant="ghost" onClick={handleSignOut}>Kijelentkezés</Button>
              </>
            ) : (
              <Button asChild variant="outline">
                <Link href="/login">Bejelentkezés</Link>
              </Button>
            )}
             <Button asChild variant="secondary">
                <Link href="/dashboard">Vissza a Műszerfalra</Link>
             </Button>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8 grid place-items-center text-center">
        <div className="py-20">
          <h1 className="text-5xl font-bold font-headline text-accent">Python Játék Kurzus</h1>
          <p className="text-muted-foreground mt-4 text-xl max-w-2xl mx-auto">
            Hamarosan érkezik! Ezen a kurzuson megtanulhatod, hogyan készíts saját játékokat a Python programozási nyelv segítségével, lépésről lépésre.
          </p>
          <div className="mt-8 flex justify-center">
            <div className="w-24 h-24 border-8 border-accent border-dashed rounded-full animate-spin" />
          </div>
        </div>
      </main>
    </div>
  );
}
