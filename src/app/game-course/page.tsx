
'use client';

import * as React from 'react';
import { gameCourse, type Module, type Lesson } from '@/lib/courses';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { CourseSidebar } from '@/components/pylearn/course-sidebar';
import { Gamepad2, Sparkles } from 'lucide-react';
import { QuizView } from '@/components/pylearn/quiz-view';
import { PyLearnLogo } from '@/components/icons/pylearn-logo';
import { ChatAssistant } from '@/components/pylearn/chat-assistant';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useUser } from '@/firebase/auth/use-user';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc, query, setDoc } from 'firebase/firestore';
import { UserProgress } from '../dashboard/page';
import { PygameRunner } from '@/components/pylearn/pygame-runner';
import Head from 'next/head';

type ActiveItem = {
  type: 'lesson' | 'quiz';
  moduleId: string;
  itemId: string;
};

export default function GameCoursePage() {
  const [course, setCourse] = React.useState<Module[]>(gameCourse);
  const [activeItem, setActiveItem] = React.useState<ActiveItem | null>(null);
  const [completedLessons, setCompletedLessons] = React.useState<Set<string>>(new Set());
  const [completedQuizzes, setCompletedQuizzes] = React.useState<Set<string>>(new Set());
  const [quizScores, setQuizScores] = React.useState<Record<string, number>>({});
  const contentRef = React.useRef<HTMLDivElement>(null);
  const { user } = useUser();
  const firestore = useFirestore();

  const progressQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'progress'));
  }, [user, firestore]);

  const { data: progressData } = useCollection<UserProgress>(progressQuery);

  React.useEffect(() => {
    if (progressData) {
      const allCompletedLessons = new Set<string>();
      const allCompletedQuizzes = new Set<string>();
      const allQuizScores: Record<string, number> = {};
      let lastActive: ActiveItem | null = null;
      
      progressData.forEach(p => {
        if (course.some(m => m.id === p.moduleId)) {
            (p.completedLessons || []).forEach(lessonId => allCompletedLessons.add(lessonId));
            (p.completedQuizzes || []).forEach(quizId => allCompletedQuizzes.add(quizId));
            if (p.quizScores) {
                Object.assign(allQuizScores, p.quizScores);
            }
            if(p.lastViewed && course.some(m => m.id === p.moduleId)) {
                 lastActive = {
                    type: p.lastViewed.type,
                    moduleId: p.moduleId,
                    itemId: p.lastViewed.itemId,
                 }
            }
        }
      });

      setCompletedLessons(allCompletedLessons);
      setCompletedQuizzes(allCompletedQuizzes);
      setQuizScores(allQuizScores);
      if(lastActive && !activeItem) {
        setActiveItem(lastActive);
      }
    }
  }, [progressData, activeItem, course]);


  React.useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [activeItem]);
  
  const updateProgress = React.useCallback(async (moduleId: string, updates: Partial<UserProgress>) => {
    if (!user) return;
    const progressRef = doc(firestore, 'users', user.uid, 'progress', moduleId);
    
    const existingProgress = progressData?.find(p => p.id === moduleId);

    const newProgress: Partial<UserProgress> = {
        ...existingProgress,
        ...updates
    };

    if (updates.completedLessons) {
        const combinedLessons = new Set([
            ...(existingProgress?.completedLessons || []),
            ...updates.completedLessons
        ]);
        newProgress.completedLessons = Array.from(combinedLessons);
    }
    
    await setDoc(progressRef, newProgress, { merge: true });
  }, [user, firestore, progressData]);

  React.useEffect(() => {
    if (activeItem && user) {
        const { type, itemId, moduleId } = activeItem;
        updateProgress(moduleId, { lastViewed: { type, itemId }});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeItem, user]);
  
  const handleSelectItem = (type: 'lesson' | 'quiz', moduleId: string, itemId: string) => {
    const newActiveItem = { type, moduleId, itemId };
    setActiveItem(newActiveItem);
  };

  const handleCompleteLesson = (lessonId: string) => {
    if (completedLessons.has(lessonId) || !user || !activeItem) return;

    const newCompleted = new Set(completedLessons);
    newCompleted.add(lessonId);
    setCompletedLessons(newCompleted);
    
    updateProgress(activeItem.moduleId, {
        completedLessons: Array.from(newCompleted).filter(id => course.find(m => m.id === activeItem.moduleId)?.lessons.some(l => l.id === id))
    });
  };

  const handleNextLesson = () => {
    if (!activeItem || activeItem.type !== 'lesson') return;

    if (!completedLessons.has(activeItem.itemId)) {
      return;
    }

    const currentModuleIndex = course.findIndex(m => m.id === activeItem.moduleId);
    if (currentModuleIndex === -1) return;

    const currentModule = course[currentModuleIndex];
    const currentLessonIndex = currentModule.lessons.findIndex(l => l.id === activeItem.itemId);

    if (currentLessonIndex < currentModule.lessons.length - 1) {
      const nextLesson = currentModule.lessons[currentLessonIndex + 1];
      handleSelectItem('lesson', currentModule.id, nextLesson.id);
    } else {
      handleSelectItem('quiz', currentModule.id, currentModule.id);
    }
  };

  const handleQuizComplete = (quizId: string, score: number) => {
    const newQuizScores = { ...quizScores, [quizId]: score };
    setQuizScores(newQuizScores);

    if (score >= 80) {
      const newCompletedQuizzes = new Set(completedQuizzes);
      newCompletedQuizzes.add(quizId);
      setCompletedQuizzes(newCompletedQuizzes);
      if (user) {
        updateProgress(quizId, { 
            quizScores: newQuizScores,
            completedQuizzes: Array.from(newCompletedQuizzes)
        });
      }

      const currentModuleIndex = course.findIndex(m => m.id === quizId);
      if (currentModuleIndex > -1 && currentModuleIndex < course.length - 1) {
        const nextModule = course[currentModuleIndex + 1];
        if (nextModule && nextModule.lessons.length > 0) {
          handleSelectItem('lesson', nextModule.id, nextModule.lessons[0].id);
        }
      }
    } else {
        if(user) {
            updateProgress(quizId, { quizScores: newQuizScores });
        }
    }
  };

  const getActiveContent = (): {
    module: Module | undefined;
    lesson: Lesson | undefined;
    quiz: Module['quiz'] | undefined;
  } => {
    if (!activeItem) return { module: undefined, lesson: undefined, quiz: undefined };
    const module = course.find((m) => m.id === activeItem.moduleId);
    if (!module) return { module: undefined, lesson: undefined, quiz: undefined };

    if (activeItem.type === 'lesson') {
      const lesson = module.lessons.find((l) => l.id === activeItem.itemId);
      return { module, lesson, quiz: undefined };
    }
    if (activeItem.type === 'quiz') {
      return { module, lesson: undefined, quiz: module.quiz };
    }
    return { module: undefined, lesson: undefined, quiz: undefined };
  };

  const { module, lesson, quiz } = getActiveContent();

  const renderContent = () => {
    if (!activeItem || !module) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-background">
          <Gamepad2 className="w-24 h-24 mb-6 text-accent" />
          <h1 className="font-headline text-4xl font-bold text-foreground mb-2">
            Üdv a Python Játék Kurzuson!
          </h1>
          <p className="text-muted-foreground max-w-md text-lg">
            Készen állsz, hogy elkészítsd az első játékodat? Válassz egy leckét a bal oldali menüből, és vágj bele a Pygame világába!
          </p>
        </div>
      );
    }

    const isLastLessonInModule = lesson ? module.lessons[module.lessons.length - 1].id === lesson.id : false;
    const isLessonCompleted = lesson?.id ? completedLessons.has(lesson.id) : false;

    return (
      <div className="flex flex-col h-full">
        <div className="flex-shrink-0 px-6 pt-4 border-b pb-4">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-accent" />
            <p className="text-sm font-medium text-accent">{module.title}</p>
          </div>
          <h1 className="font-headline text-3xl font-bold mt-1">
            {lesson?.title ?? 'Modulzáró kvíz'}
          </h1>
        </div>

        <div className="flex-grow overflow-auto" ref={contentRef}>
          {lesson && (
            <PygameRunner
                key={lesson.id}
                lesson={lesson}
                isCompleted={isLessonCompleted}
                onComplete={() => handleCompleteLesson(lesson.id)}
                onNextLesson={handleNextLesson}
                isLastLessonInModule={isLastLessonInModule}
             />
          )}
          {quiz && (
            <div className='p-6'>
                <QuizView
                quiz={quiz}
                quizId={module.id}
                onQuizComplete={handleQuizComplete}
                score={quizScores[module.id]}
                />
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
    <Head>
        <link rel="stylesheet" href="https://pyscript.net/releases/2024.1.1/core.css" />
        <script type="module" src="https://pyscript.net/releases/2024.1.1/core.js" async></script>
    </Head>
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader>
          <Link href="/" className="flex items-center gap-2">
            <PyLearnLogo className="w-8 h-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-foreground">
              PyTanoda
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <CourseSidebar
            course={course}
            activeItem={activeItem}
            completedLessons={completedLessons}
            completedQuizzes={completedQuizzes}
            onSelectItem={handleSelectItem}
          />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-2 lg:p-4 border-b h-[65px]">
          <SidebarTrigger />
          <div className="flex items-center gap-4">
            {user ? (
                 <Button asChild variant="outline">
                    <Link href="/dashboard">Műszerfal</Link>
                 </Button>
            ) : (
                <Button asChild variant="outline">
                    <Link href="/login">Bejelentkezés</Link>
                </Button>
            )}
          </div>
        </header>
        <main className="flex-grow" style={{ height: 'calc(100vh - 65px)' }}>
          {renderContent()}
        </main>
      </SidebarInset>
      <ChatAssistant lesson={lesson} />
    </SidebarProvider>
    </>
  );
}
