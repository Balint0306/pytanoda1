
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
import { useCollection, useMemoFirebase } from '@/firebase';
import { useFirestore } from '@/firebase/provider';
import { collection, query } from 'firebase/firestore';
import { pythonCourse } from '@/lib/courses';
import { Progress } from '@/components/ui/progress';

export type UserProgress = {
    id: string;
    moduleId: string;
    completedLessons: string[];
    completedQuizzes: string[];
    lastViewed: {
        type: 'lesson' | 'quiz';
        itemId: string;
    };
    quizScores: Record<string, number>;
};


function ProgressCard() {
    const { user, initialising } = useUser();
    const firestore = useFirestore();

    const progressQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'users', user.uid, 'progress'));
    }, [user, firestore]);
    const { data: progressData, isLoading } = useCollection<UserProgress>(progressQuery);

    if (isLoading || initialising) {
        return (
             <Card>
                <CardHeader>
                    <CardTitle>Haladásom</CardTitle>
                    <CardDescription>Pillanat, töltöm a haladásodat...</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                </CardContent>
            </Card>
        )
    }

    if (!progressData || progressData.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Haladásom</CardTitle>
                    <CardDescription>Itt fogod látni, hol tartasz a kurzusban.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Még nem kezdted el a kurzust. Vágj bele!</p>
                </CardContent>
            </Card>
        )
    }

    const totalLessons = pythonCourse.reduce((acc, mod) => acc + mod.lessons.length, 0);
    const totalQuizzes = pythonCourse.length;
    const totalCompletableItems = totalLessons + totalQuizzes;

    const completedLessonsCount = progressData.reduce((acc, prog) => acc + (prog.completedLessons?.length || 0), 0);
    const completedQuizzesCount = progressData.reduce((acc, prog) => acc + (prog.completedQuizzes?.length || 0), 0);
    const completedItems = completedLessonsCount + completedQuizzesCount;
    
    const overallProgress = totalCompletableItems > 0 ? (completedItems / totalCompletableItems) * 100 : 0;


    return (
        <Card>
            <CardHeader>
                <CardTitle>Haladásom</CardTitle>
                <CardDescription>A teljes kurzus {Math.round(overallProgress)}%-át végezted el.</CardDescription>
            </CardHeader>
            <CardContent>
                <Progress value={overallProgress} className="h-2 mb-4" />
                <ul className="space-y-2">
                    {pythonCourse.map(module => {
                        const moduleProgress = progressData.find(p => p.moduleId === module.id);
                        const completedInModule = moduleProgress?.completedLessons?.length || 0;
                        const lessonsInModule = module.lessons.length;
                        const modulePercentage = lessonsInModule > 0 ? (completedInModule / lessonsInModule) * 100 : 0;
                        const isModuleComplete = (moduleProgress?.completedQuizzes || []).includes(module.id);
                        
                        return (
                             <li key={module.id} className="text-sm text-muted-foreground">
                                <div className="flex justify-between">
                                    <span>{module.title}</span>
                                    <span className="font-semibold">{isModuleComplete ? '100%' : `${Math.round(modulePercentage)}%`}</span>
                                </div>
                                <Progress value={isModuleComplete ? 100 : modulePercentage} className="h-1 mt-1" />
                            </li>
                        )
                    })}
                </ul>
            </CardContent>
        </Card>
    );
}

function BadgesCard() {
    const { user, initialising } = useUser();
    const firestore = useFirestore();

    const progressQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'users', user.uid, 'progress'));
    }, [user, firestore]);
    const { data: progressData, isLoading } = useCollection<UserProgress>(progressQuery);

    if (isLoading || initialising) return <p>Betöltés...</p>;

    const completedModules = progressData?.filter(p => (p.completedQuizzes || []).includes(p.moduleId)) || [];

    return (
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-amber-500" />
                    Jelvényeim
                </CardTitle>
                <CardDescription>Teljesítsd a modulokat, hogy megszerezd őket!</CardDescription>
            </CardHeader>
            <CardContent>
                {completedModules.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {completedModules.map(p => {
                            const module = pythonCourse.find(m => m.id === p.moduleId);
                            return (
                                <div key={p.id} className="flex flex-col items-center text-center p-2 bg-secondary rounded-lg w-20">
                                    <Star className="w-8 h-8 text-amber-500 fill-amber-400" />
                                    <span className="text-xs mt-1 font-semibold">{module?.title || 'Jelvény'}</span>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <p className="text-muted-foreground">Még nincsenek jelvényeid. Kezdj el tanulni!</p>
                )}
            </CardContent>
        </Card>
    )
}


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
                <BadgesCard />
                <ProgressCard />
            </div>
        </div>

        <div>
            <CodeDoctor />
        </div>

      </main>
    </div>
  );
}
