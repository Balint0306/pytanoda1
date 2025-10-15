
"use client";

import * as React from "react";
import { pythonCourse, type Module, type Lesson } from "@/lib/courses";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { CourseSidebar } from "@/components/pylearn/course-sidebar";
import { BookOpen, Bot, Plus, Sparkles, X } from "lucide-react";
import { LessonView } from "@/components/pylearn/lesson-view";
import { QuizView } from "@/components/pylearn/quiz-view";
import { PyLearnLogo } from "@/components/icons/pylearn-logo";
import { ChatAssistant } from "@/components/pylearn/chat-assistant";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generateModule } from "@/ai/flows/generate-module-flow";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { useUser } from "@/firebase/auth/use-user";


type ActiveItem = {
  type: "lesson" | "quiz";
  moduleId: string;
  itemId: string;
};

export default function Home() {
  const { toast } = useToast();
  const [course, setCourse] = React.useState<Module[]>(pythonCourse);
  const [activeItem, setActiveItem] = React.useState<ActiveItem | null>(null);
  const [completedLessons, setCompletedLessons] = React.useState<Set<string>>(
    new Set()
  );
  const [completedQuizzes, setCompletedQuizzes] = React.useState<Set<string>>(
    new Set()
  );
  const [quizScores, setQuizScores] = React.useState<Record<string, number>>(
    {}
  );
  const contentRef = React.useRef<HTMLDivElement>(null);
  const { user } = useUser();

  React.useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [activeItem]);
  
  const handleSelectItem = (
    type: "lesson" | "quiz",
    moduleId: string,
    itemId: string
  ) => {
    setActiveItem({ type, moduleId, itemId });
  };

  const handleCompleteLesson = (lessonId: string) => {
    setCompletedLessons((prev) => {
      const newSet = new Set(prev);
      newSet.add(lessonId);
      return newSet;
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
      setActiveItem({ type: 'lesson', moduleId: currentModule.id, itemId: nextLesson.id });
    } else {
      setActiveItem({ type: 'quiz', moduleId: currentModule.id, itemId: currentModule.id });
    }
  };

  const handleQuizComplete = (quizId: string, score: number) => {
    setQuizScores((prev) => ({ ...prev, [quizId]: score }));

    if (score >= 80) {
        setCompletedQuizzes((prev) => {
            const newSet = new Set(prev);
            newSet.add(quizId);
            return newSet;
        });
        const currentModuleIndex = course.findIndex(m => m.id === quizId);
        if (currentModuleIndex > -1 && currentModuleIndex < course.length - 1) {
            const nextModule = course[currentModuleIndex + 1];
            if (nextModule && nextModule.lessons.length > 0) {
              setActiveItem({ type: 'lesson', moduleId: nextModule.id, itemId: nextModule.lessons[0].id });
            }
        }
    }
  };

  const getActiveContent = (): {
    module: Module | undefined;
    lesson: Lesson | undefined;
    quiz: Module["quiz"] | undefined;
  } => {
    if (!activeItem) return { module: undefined, lesson: undefined, quiz: undefined };
    const module = course.find((m) => m.id === activeItem.moduleId);
    if (!module) return { module: undefined, lesson: undefined, quiz: undefined };

    if (activeItem.type === "lesson") {
      const lesson = module.lessons.find((l) => l.id === activeItem.itemId);
      return { module, lesson, quiz: undefined };
    }
    if (activeItem.type === "quiz") {
      return { module, lesson: undefined, quiz: module.quiz };
    }
    return { module: undefined, lesson: undefined, quiz: undefined };
  };

  const { module, lesson, quiz } = getActiveContent();

  const renderContent = () => {
    if (!activeItem || !module) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-background">
          <PyLearnLogo className="w-24 h-24 mb-6 text-primary" />
          <h1 className="font-headline text-4xl font-bold text-foreground mb-2">
            Üdvözlünk a PyTanodában!
          </h1>
          <p className="text-muted-foreground max-w-md text-lg">
            Kezdd meg interaktív utazásodat a Python programozás világában! Válassz egy leckét a bal oldali menüből, vagy generálj egy teljesen új tananyagot az AI segítségével!
          </p>
        </div>
      );
    }
    
    const isLastLessonInModule = lesson ? module.lessons[module.lessons.length - 1].id === lesson.id : false;
    const isLessonCompleted =
      lesson?.id ? completedLessons.has(lesson.id) : false;

    return (
        <div className="flex flex-col h-full">
            <div className="flex-shrink-0 px-6 pt-4 border-b pb-4">
                <div className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-primary" />
                    <p className="text-sm font-medium text-primary">{module.title}</p>
                </div>
                <h1 className="font-headline text-3xl font-bold mt-1">
                    {lesson?.title ?? "Modulzáró kvíz"}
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
            <ModuleGeneratorDialog 
              onModuleGenerated={(newModule) => setCourse(prev => [...prev, newModule])}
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
        <main className="flex-grow" style={{ height: "calc(100vh - 65px)" }}>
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
  const [topic, setTopic] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast({
        variant: "destructive",
        title: "Hiba!",
        description: "Kérlek, add meg a modul témáját.",
      });
      return;
    }
    setIsGenerating(true);
    try {
      const newModule = await generateModule({ topic });
      onModuleGenerated(newModule);
      toast({
        title: "Siker!",
        description: `Az új "${newModule.title}" modul sikeresen létrejött.`,
      });
      setIsOpen(false);
      setTopic("");
    } catch (error) {
      console.error("Module generation failed:", error);
      toast({
        variant: "destructive",
        title: "Hiba történt!",
        description: "Nem sikerült a modult legenerálni. Kérlek, próbáld újra.",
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
            Add meg a témát, amiről szeretnél egy komplett tananyagot kapni leckékkel és kvízzel.
          </DialogDescription>
        </DialogHeader>
        {isGenerating ? (
          <div className="flex flex-col items-center justify-center py-10">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="mt-4 text-muted-foreground">Modul generálása folyamatban...</p>
              <p className="text-sm text-muted-foreground">(Ez akár egy percig is eltarthat)</p>
          </div>
        ) : (
          <div className="grid gap-4 py-4">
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
