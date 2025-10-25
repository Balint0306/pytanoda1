
'use client';

import { CodeDoctor } from '@/components/pylearn/code-doctor';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PyLearnLogo } from '@/components/icons/pylearn-logo';
import Link from 'next/link';
import { useUser } from '@/firebase/auth/use-user';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, HelpCircle, Star, Trophy } from 'lucide-react';
import { useCollection, useMemoFirebase } from '@/firebase';
import { useFirestore } from '@/firebase/provider';
import { collection, query } from 'firebase/firestore';
import { allCourses } from '@/lib/courses';
import { Progress } from '@/components/ui/progress';

export type UserProgress = {
    id: string; // Module ID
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

    const progressQueryBasics = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'users', user.uid, 'progress', 'python-basics', 'modules'));
    }, [user, firestore]);
    
    const progressQueryAdvanced = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'users', user.uid, 'progress', 'advanced-python', 'modules'));
    }, [user, firestore]);

    const { data: progressDataBasics, isLoading: isLoadingBasics } = useCollection<UserProgress>(progressQueryBasics);
    const { data: progressDataAdvanced, isLoading: isLoadingAdvanced } = useCollection<UserProgress>(progressQueryAdvanced);
    
    const progressData = [...(progressDataBasics || []), ...(progressDataAdvanced || [])];
    const isLoading = isLoadingBasics || isLoadingAdvanced;

    if (isLoading || initialising) {
        return (
             <div className="flex items-center justify-center p-8">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
             </div>
        )
    }
    
    const totalLessons = allCourses.reduce((courseAcc, course) => courseAcc + course.modules.reduce((moduleAcc, mod) => moduleAcc + mod.lessons.length, 0), 0);
    const totalQuizzes = allCourses.reduce((acc, course) => acc + course.modules.length, 0);
    const totalCompletableItems = totalLessons + totalQuizzes;

    const completedLessonsCount = progressData?.reduce((acc, prog) => acc + (prog.completedLessons?.length || 0), 0) || 0;
    const completedQuizzesCount = progressData?.reduce((acc, prog) => acc + (prog.completedQuizzes?.length || 0), 0) || 0;
    const completedItems = completedLessonsCount + completedQuizzesCount;
    
    const overallProgress = totalCompletableItems > 0 ? (completedItems / totalCompletableItems) * 100 : 0;
    const highestScore = progressData.length > 0 ? Math.max(0, ...progressData.map(p => Object.values(p.quizScores || {})).flat()) : 0;

    return (
        <div className="flex flex-col h-full">
            <CardHeader>
                <CardTitle>Összesített haladásom</CardTitle>
                <CardDescription>A kurzusok {Math.round(overallProgress)}%-át végezted el.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <Progress value={overallProgress} className="h-2 mb-6" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                    <div>
                        <CheckCircle2 className="w-8 h-8 mx-auto text-green-500 mb-2" />
                        <p className="font-bold text-2xl">{completedLessonsCount}</p>
                        <p className="text-sm text-muted-foreground">Elvégzett lecke</p>
                    </div>
                    <div>
                        <HelpCircle className="w-8 h-8 mx-auto text-blue-500 mb-2" />
                        <p className="font-bold text-2xl">{completedQuizzesCount}</p>
                        <p className="text-sm text-muted-foreground">Teljesített kvíz</p>
                    </div>
                    <div>
                        <Trophy className="w-8 h-8 mx-auto text-amber-500 mb-2" />
                        <p className="font-bold text-2xl">{highestScore}%</p>
                        <p className="text-sm text-muted-foreground">Legjobb pontszám</p>
                    </div>
                </div>
            </CardContent>
             <CardFooter>
                 <BadgesCard />
             </CardFooter>
        </div>
    );
}

function BadgesCard() {
    const { user, initialising } = useUser();
    const firestore = useFirestore();

    const progressQueryBasics = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'users', user.uid, 'progress', 'python-basics', 'modules'));
    }, [user, firestore]);
    
    const progressQueryAdvanced = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'users', user.uid, 'progress', 'advanced-python', 'modules'));
    }, [user, firestore]);

    const { data: progressDataBasics, isLoading: isLoadingBasics } = useCollection<UserProgress>(progressQueryBasics);
    const { data: progressDataAdvanced, isLoading: isLoadingAdvanced } = useCollection<UserProgress>(progressQueryAdvanced);

    const isLoading = isLoadingBasics || isLoadingAdvanced;
    const progressData = [...(progressDataBasics || []), ...(progressDataAdvanced || [])];

    const completedModules = progressData.filter(p => (p.completedQuizzes || []).includes(p.moduleId)) || [];
    
    const allModules = allCourses.flatMap(course => course.modules);

    return (
         <div className="w-full">
            <h4 className="font-semibold text-sm mb-2 text-muted-foreground">Jelvényeim</h4>
            {isLoading || initialising ? <p>Betöltés...</p> : (
                completedModules.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {completedModules.map(p => {
                            const module = allModules.find(m => m.id === p.moduleId);
                            return (
                                <div key={p.id} className="flex flex-col items-center text-center p-2 bg-secondary rounded-lg w-20" title={module?.title || 'Jelvény'}>
                                    <Star className="w-8 h-8 text-amber-500 fill-amber-400" />
                                    <span className="text-xs mt-1 font-semibold truncate w-full">{module?.title || 'Jelvény'}</span>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">Teljesítsd a modulokat, hogy megszerezd őket!</p>
                )
            )}
        </div>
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
        <div>
            <h1 className="text-4xl font-bold font-headline">Üdvözlünk újra, {user.displayName?.split(' ')[0] || user.email?.split('@')[0]}!</h1>
            <p className="text-muted-foreground mt-2">Folytasd a tanulást ott, ahol abbahagytad, és kövesd nyomon a haladásodat.</p>
        </div>
        
        <div className="grid gap-8">
          <Card className="grid md:grid-cols-2 overflow-hidden">
              <div className="p-8 sm:p-10 flex flex-col justify-center bg-gradient-to-br from-primary/10 to-transparent">
                   <CardTitle className="flex items-center gap-2 text-2xl font-headline">
                      <BookOpen className="w-7 h-7 text-primary" />
                      Kurzusok
                  </CardTitle>
                  <CardDescription className="mt-2 mb-6">Folytasd a Python programozás alapjainak elsajátítását az interaktív kurzusainkkal.</CardDescription>
                  <Button asChild size="lg" className="self-start">
                      <Link href="/">
                          Kurzusok megtekintése <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                  </Button>
              </div>
              <div className="flex flex-col border-t md:border-t-0 md:border-l">
                  <ProgressCard />
              </div>
          </Card>
        </div>


        <div>
            <CodeDoctor />
        </div>

      </main>
    </div>
  );
}
