
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PyLearnLogo } from '@/components/icons/pylearn-logo';
import Link from 'next/link';
import { useUser } from '@/firebase/auth/use-user';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, Star, Trophy, Book, Beaker, Sparkles } from 'lucide-react';
import { useCollection, useMemoFirebase } from '@/firebase';
import { useFirestore } from '@/firebase/provider';
import { collection, query } from 'firebase/firestore';
import { allCourses, type Course, type Module } from '@/lib/courses';
import { Progress } from '@/components/ui/progress';

export type UserProgress = {
    id: string; // Module ID
    userId: string;
    moduleId: string;
    completedLessons?: string[];
    completedQuizzes?: string[];
    lastViewed?: {
        type: 'lesson' | 'quiz';
        itemId: string;
    };
    quizScores?: Record<string, number>;
};


function CourseProgressCard({ course, userProgress }: { course: Course; userProgress: UserProgress[] | null }) {
    const courseModuleIds = new Set(course.modules.map(m => m.id));

    const courseProgressData = userProgress?.filter(p => courseModuleIds.has(p.moduleId)) || [];

    const totalLessons = course.modules.reduce((acc, mod) => acc + mod.lessons.length, 0);
    const totalQuizzes = course.modules.length;
    const totalCompletableItems = totalLessons + totalQuizzes;

    const completedLessonsCount = courseProgressData.reduce((acc, prog) => acc + (prog.completedLessons?.length || 0), 0);
    const completedQuizzesCount = courseProgressData.reduce((acc, prog) => acc + (prog.completedQuizzes?.length || 0), 0);
    const completedItems = completedLessonsCount + completedQuizzesCount;

    const overallProgress = totalCompletableItems > 0 ? (completedItems / totalCompletableItems) * 100 : 0;
    const highestScore = courseProgressData.length > 0
        ? Math.max(0, ...courseProgressData.map(p => Object.values(p.quizScores || {})).flat())
        : 0;

    return (
        <Card className="flex flex-col">
            <CardHeader>
                 <CardTitle className="flex items-center gap-2 text-2xl font-headline">
                      {course.id === 'advanced-python' ? <Star className="w-7 h-7 text-amber-500" /> : <Book className="w-7 h-7 text-primary" />}
                      {course.title}
                  </CardTitle>
                <CardDescription>{course.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                 <div className="mb-6">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-muted-foreground">Haladás</span>
                        <span className="text-sm font-bold">{Math.round(overallProgress)}%</span>
                    </div>
                    <Progress value={overallProgress} className="h-2" />
                 </div>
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
                 <Button asChild className="w-full">
                    <Link href="/">
                        Kurzus folytatása <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
             </CardFooter>
        </Card>
    );
}

function BadgesCard({ userProgress }: { userProgress: UserProgress[] | null }) {
    const allModules = allCourses.flatMap(course => course.modules);
    
    const completedModules = userProgress?.filter(p => 
        (p.completedQuizzes || []).includes(p.moduleId)
    ) || [];

    return (
        <Card>
            <CardHeader>
                 <CardTitle>Jelvényeim</CardTitle>
                 <CardDescription>A sikeresen teljesített modulokért szerzett jelvényeid.</CardDescription>
            </CardHeader>
            <CardContent>
                 {completedModules.length > 0 ? (
                    <div className="flex flex-wrap gap-4">
                        {completedModules.map(p => {
                            const module = allModules.find(m => m.id === p.moduleId);
                            if (!module) return null;
                            return (
                                <div key={p.id} className="flex flex-col items-center text-center p-2 bg-secondary rounded-lg w-24" title={module.title}>
                                    <Star className="w-10 h-10 text-amber-500 fill-amber-400 mb-2" />
                                    <span className="text-xs mt-1 font-semibold text-center w-full">{module.title}</span>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground py-8 text-center">Még nem szereztél jelvényt. Teljesíts egy modult, hogy megkapd az elsőt!</p>
                )}
            </CardContent>
        </Card>
    )
}


export default function DashboardPage() {
  const { user, initialising, signOut } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const progressQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'progress'));
  }, [user, firestore]);

  const { data: userProgress, isLoading } = useCollection<UserProgress>(progressQuery);


  useEffect(() => {
    if (!initialising && !user) {
      router.replace('/login');
    }
  }, [initialising, user, router]);

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  }

  if (initialising || !user || isLoading) {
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
        
        <Card>
            <CardHeader>
                <CardTitle>Kurzusaim</CardTitle>
                <CardDescription>Itt láthatod az egyes kurzusokban elért haladásodat.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
                {allCourses.map(course => (
                    <CourseProgressCard key={course.id} course={course} userProgress={userProgress} />
                ))}
            </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
            <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl font-headline">
                        <Beaker className="h-6 w-6 text-primary" />
                        Kód Teszter
                    </CardTitle>
                    <CardDescription>Teszteld a tudásod! Add meg a feladatot, illeszd be a kódodat, és az AI kiértékeli a megoldásod helyességét.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">Ez az eszköz segít ellenőrizni, hogy a kódod funkcionálisan azt csinálja-e, amit a feladatleírás kér. Az AI szimulálja a futtatást, és részletes visszajelzést ad a helyességről, a hibákról és a lehetséges javításokról.</p>
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full">
                        <Link href="/code-tester">
                            Irány a Kód Teszter <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
             <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl font-headline">
                        <Sparkles className="h-6 w-6 text-primary" />
                        Kóddoktor
                    </CardTitle>
                    <CardDescription>Elakadtál? Az AI segít megérteni a kódot, elmagyarázza a működését és segít a hibakeresésben.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                     <p className="text-sm text-muted-foreground">Másold be a Python kódodat, és az AI részletesen, lépésről-lépésre elmagyarázza, mit csinál. Ha hiba van benne, segít megtalálni és kijavítani, sőt, még javaslatokat is tesz a hatékonyabb megoldásokra.</p>
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full">
                        <Link href="/code-doctor">
                            Irány a Kóddoktor <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>

        <div className="grid gap-8">
            <BadgesCard userProgress={userProgress} />
        </div>

      </main>
    </div>
  );
}

