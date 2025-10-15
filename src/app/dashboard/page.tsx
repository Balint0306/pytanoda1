
'use client';

import { CodeDoctor } from '@/components/pylearn/code-doctor';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PyLearnLogo } from '@/components/icons/pylearn-logo';
import Link from 'next/link';
import { useUser } from '@/firebase/auth/use-user';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ArrowRight, BookOpen, Star } from 'lucide-react';

export default function DashboardPage() {
  const { user, initialising, signOut } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!initialising && !user) {
      router.replace('/login');
    }
  }, [initialising, user, router]);

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  }

  if (initialising || !user) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-secondary/40">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
    );
  }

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
            <p className="text-sm text-muted-foreground hidden sm:block">{user.email}</p>
            <Button variant="ghost" onClick={handleSignOut}>Kijelentkezés</Button>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8 grid gap-8">
        <h1 className="text-4xl font-bold font-headline">Műszerfal</h1>

        <div className="grid md:grid-cols-3 gap-8">
            <Card className="md:col-span-2">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <BookOpen className="w-6 h-6 text-primary" />
                        Python Kurzus
                    </CardTitle>
                    <CardDescription>Folytasd a Python programozás alapjainak elsajátítását az interaktív kurzusunkkal.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild size="lg">
                        <Link href="/">
                            Kurzus folytatása <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Star className="w-5 h-5 text-amber-500" />
                            Jelvényeim
                        </CardTitle>
                        <CardDescription>Teljesítsd a modulokat, hogy megszerezd őket!</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Még nincsenek jelvényeid. Kezdj el tanulni!</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Haladásom</CardTitle>
                        <CardDescription>Itt fogod látni, hol tartasz a kurzusban.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">A haladásod automatikusan mentésre kerül, amint elkezded a leckéket.</p>
                    </CardContent>
                </Card>
            </div>
        </div>

        <div>
            <CodeDoctor />
        </div>

      </main>
    </div>
  );
}
