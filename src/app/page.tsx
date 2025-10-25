
'use client';

import * as React from 'react';
import { allCourses, type Course, type Module, type Lesson } from '@/lib/courses';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { CourseSidebar } from '@/components/pylearn/course-sidebar';
import { BookOpen, Sparkles } from 'lucide-react';
import { LessonView } from '@/components/pylearn/lesson-view';
import { QuizView } from '@/components/pylearn/quiz-view';
import { PyLearnLogo } from '@/components/icons/pylearn-logo';
import { ChatAssistant } from '@/components/pylearn/chat-assistant';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { generateModule } from '@/ai/flows/generate-module-flow';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useUser } from '@/firebase/auth/use-user';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc, query, setDoc } from 'firebase/firestore';
import { UserProgress } from './dashboard/page';
import { Slider } from '@/components/ui/slider';

type ActiveItem = {
  type: 'lesson' | 'quiz';
  moduleId: string;
  itemId: string;
};

export default function Home() {
  const { toast } = useToast();
  const [courses, setCourses] = React.useState<Course[]>(allCourses);
  const [selectedCourse, setSelectedCourse] = React.useState<Course | null>(allCourses.find(c => c.id === 'python-basics') || allCourses[0]);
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
      let lastViewedModuleId: string | null = null;
      
      progressData.forEach(p => {
        (p.completedLessons || []).forEach(lessonId => allCompletedLessons.add(lessonId));
        (p.completedQuizzes || []).forEach(quizId => allCompletedQuizzes.add(quizId));
        if (p.quizScores) {
            Object.assign(allQuizScores, p.quizScores);
        }
        if(p.lastViewed) {
             lastViewedModuleId = p.moduleId;
             lastActive = {
                type: p.lastViewed.type,
                moduleId: p.moduleId,
                itemId: p.lastViewed.itemId,
             }
        }
      });

      setCompletedLessons(allCompletedLessons);
      setCompletedQuizzes(allCompletedQuizzes);
      setQuizScores(allQuizScores);

      if(lastActive && !activeItem) {
        // Find which course the last viewed module belongs to
        const courseOfLastModule = allCourses.find(c => c.modules.some(m => m.id === lastViewedModuleId));
        if (courseOfLastModule && (!selectedCourse || selectedCourse.id !== courseOfLastModule.id)) {
          setSelectedCourse(courseOfLastModule);
        }
        setActiveItem(lastActive);
      }
    }
  }, [progressData, activeItem, selectedCourse]);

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
        userId: user.uid,
        moduleId: moduleId,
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
    
    if (updates.completedQuizzes) {
        const combinedQuizzes = new Set([
            ...(existingProgress?.completedQuizzes || []),
            ...updates.completedQuizzes
        ]);
        newProgress.completedQuizzes = Array.from(combinedQuizzes);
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
    if (completedLessons.has(lessonId) || !user || !activeItem || !selectedCourse) return;

    const newCompleted = new Set(completedLessons);
    newCompleted.add(lessonId);
    setCompletedLessons(newCompleted);
    
    updateProgress(activeItem.moduleId, {
        completedLessons: [lessonId]
    });
  };

  const handleNextLesson = () => {
    if (!activeItem || activeItem.type !== 'lesson' || !selectedCourse) return;

    if (!completedLessons.has(activeItem.itemId)) {
      return;
    }

    const currentModuleIndex = selectedCourse.modules.findIndex(m => m.id === activeItem.moduleId);
    if (currentModuleIndex === -1) return;

    const currentModule = selectedCourse.modules[currentModuleIndex];
    const currentLessonIndex = currentModule.lessons.findIndex(l => l.id === activeItem.itemId);

    if (currentLessonIndex < currentModule.lessons.length - 1) {
      const nextLesson = currentModule.lessons[currentLessonIndex + 1];
      handleSelectItem('lesson', currentModule.id, nextLesson.id);
    } else {
      handleSelectItem('quiz', currentModule.id, currentModule.id);
    }
  };

  const handleQuizComplete = (quizId: string, score: number) => {
    if (!selectedCourse) return;
    const newQuizScores = { ...quizScores, [quizId]: score };
    setQuizScores(newQuizScores);

    const progressUpdate: Partial<UserProgress> = {
        quizScores: { [quizId]: score }
    };

    if (score >= 80) {
      const newCompletedQuizzes = new Set(completedQuizzes);
      newCompletedQuizzes.add(quizId);
      setCompletedQuizzes(newCompletedQuizzes);
      progressUpdate.completedQuizzes = [quizId];

      if (user) {
        updateProgress(quizId, progressUpdate);
      }

      const currentModuleIndex = selectedCourse.modules.findIndex(m => m.id === quizId);
      if (currentModuleIndex > -1 && currentModuleIndex < selectedCourse.modules.length - 1) {
        const nextModule = selectedCourse.modules[currentModuleIndex + 1];
        if (nextModule && nextModule.lessons.length > 0) {
          handleSelectItem('lesson', nextModule.id, nextModule.lessons[0].id);
        }
      }
    } else {
        if(user) {
            updateProgress(quizId, progressUpdate);
        }
    }
  };

  const getActiveContent = (): {
    module: Module | undefined;
    lesson: Lesson | undefined;
    quiz: Module['quiz'] | undefined;
  } => {
    if (!activeItem || !selectedCourse) return { module: undefined, lesson: undefined, quiz: undefined };
    const module = selectedCourse.modules.find((m) => m.id === activeItem.moduleId);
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

  const handleModuleGenerated = (newModule: Module) => {
      if (!selectedCourse) return;
      const updatedCourse = {
          ...selectedCourse,
          modules: [...selectedCourse.modules, newModule]
      };
      setSelectedCourse(updatedCourse);
      // Also update the main courses array
      setCourses(courses.map(c => c.id === updatedCourse.id ? updatedCourse : c));
  }

  const renderContent = () => {
    if (!activeItem || !module || !selectedCourse) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-background">
          <PyLearnLogo className="w-24 h-24 mb-6 text-primary" />
          <h1 className="font-headline text-4xl font-bold text-foreground mb-2">
            Üdvözlünk a PyTanodában!
          </h1>
          <p className="text-muted-foreground max-w-md text-lg">
            Kezdd meg interaktív utazásodat! Válassz egy leckét a bal oldali menüből, vagy generálj egy teljesen új tananyagot az AI segítségével!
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
            <BookOpen className="w-6 h-6 text-primary" />
            <p className="text-sm font-medium text-primary">{module.title}</p>
          </div>
          <h1 className="font-headline text-3xl font-bold mt-1">
            {lesson?.title ?? 'Modulzáró kvíz'}
          </h1>
        </div>

        <div className="flex-grow overflow-auto p-6" ref={contentRef}>
          {lesson && (
            <LessonView
              key={lesson.id}
              lesson={lesson}
              isCompleted={isLessonCompleted}
              onComplete={() => handleCompleteLesson(lesson.id)}
              onNextLesson={handleNextLesson}
              isLastLessonInModule={isLastLessonInModule}
            />
          )}
          {quiz && (
            <QuizView
              quiz={quiz}
              quizId={module.id}
              onQuizComplete={handleQuizComplete}
              score={quizScores[module.id]}
            />
          )}
        </div>
      </div>
    );
  };
  
    const handleCourseChange = (courseId: string) => {
        const newCourse = courses.find(c => c.id === courseId);
        if (newCourse) {
            setSelectedCourse(newCourse);
            setActiveItem(null); // Reset active item when changing course
        }
    };


  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <PyLearnLogo className="w-8 h-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-foreground">
              PyTanoda
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          {selectedCourse && (
            <CourseSidebar
                course={selectedCourse}
                allCourses={courses}
                activeItem={activeItem}
                completedLessons={completedLessons}
                completedQuizzes={completedQuizzes}
                onSelectItem={handleSelectItem}
                onCourseChange={handleCourseChange}
            />
           )}
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-2 lg:p-4 border-b h-[65px]">
          <SidebarTrigger />
          <div className="flex items-center gap-4">
            <ModuleGeneratorDialog 
              onModuleGenerated={handleModuleGenerated}
            />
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
  );
}


function ModuleGeneratorDialog({ onModuleGenerated }: { onModuleGenerated: (module: Module) => void }) {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = React.useState(false);
  const [topic, setTopic] = React.useState('');
  const [lessonCount, setLessonCount] = React.useState([3]);
  const [isGenerating, setIsGenerating] = React.useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast({
        variant: 'destructive',
        title: 'Hiba!',
        description: 'Kérlek, add meg a modul témáját.',
      });
      return;
    }
    setIsGenerating(true);
    try {
      const newModule = await generateModule({ topic, lessonCount: lessonCount[0] });
       if (!newModule || !newModule.title || newModule.title === "Sikertelen generálás") {
        throw new Error("A modul generálása nem sikerült, az AI nem adott vissza érvényes modult.")
      }
      onModuleGenerated(newModule);
      toast({
        title: 'Siker!',
        description: `Az új "${newModule.title}" modul sikeresen létrejött.`,
      });
      setIsOpen(false);
      setTopic('');
    } catch (error) {
      console.error('Module generation failed:', error);
      toast({
        variant: 'destructive',
        title: 'Hiba történt!',
        description: 'Nem sikerült a modult legenerálni. Kérlek, próbáld újra.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Sparkles className="w-4 h-4 mr-2" />
          Új Modul Generálása
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Új tananyag modul generálása</DialogTitle>
          <DialogDescription>
            Add meg a témát, és válaszd ki, hány leckéből álljon a tananyag.
          </DialogDescription>
        </DialogHeader>
        {isGenerating ? (
          <div className="flex flex-col items-center justify-center py-10">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="mt-4 text-muted-foreground">Modul generálása folyamatban...</p>
              <p className="text-sm text-muted-foreground">(Ez akár egy percig is eltarthat)</p>
          </div>
        ) : (
          <div className="space-y-8 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="topic" className="text-right">
                Téma
              </Label>
              <Input
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="col-span-3"
                placeholder="Pl. Adatbázisok használata Pythonnal"
              />
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
                <Label className="text-right pt-2">
                    Leckék
                </Label>
                <div className="col-span-3 space-y-2">
                    <Slider
                        value={lessonCount}
                        onValueChange={setLessonCount}
                        min={2}
                        max={5}
                        step={1}
                    />
                    <div className="text-center text-sm text-muted-foreground font-medium">
                        {lessonCount[0]} lecke és {lessonCount[0]} kvízkérdés
                    </div>
                </div>
            </div>
          </div>
        )}
        <DialogFooter>
          <Button type="button" onClick={handleGenerate} disabled={isGenerating}>
            Generálás
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
