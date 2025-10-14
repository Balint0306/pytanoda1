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
import { BookOpen } from "lucide-react";
import { LessonView } from "@/components/pylearn/lesson-view";
import { QuizView } from "@/components/pylearn/quiz-view";
import { PyLearnLogo } from "@/components/icons/pylearn-logo";
import { ChatAssistant } from "@/components/pylearn/chat-assistant";


type ActiveItem = {
  type: "lesson" | "quiz";
  moduleId: string;
  itemId: string;
};

export default function Home() {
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
  
    // Lesson completion is now handled in LessonView, so we just check it
    if (!completedLessons.has(activeItem.itemId)) {
      // This case should ideally not be hit if the button is disabled correctly
      return;
    }
  
    const currentModuleIndex = pythonCourse.findIndex(m => m.id === activeItem.moduleId);
    if (currentModuleIndex === -1) return;
  
    const currentModule = pythonCourse[currentModuleIndex];
    const currentLessonIndex = currentModule.lessons.findIndex(l => l.id === activeItem.itemId);
  
    // If it's not the last lesson in the module, go to the next lesson
    if (currentLessonIndex < currentModule.lessons.length - 1) {
      const nextLesson = currentModule.lessons[currentLessonIndex + 1];
      setActiveItem({ type: 'lesson', moduleId: currentModule.id, itemId: nextLesson.id });
    } else {
      // If it is the last lesson, go to the quiz
      setActiveItem({ type: 'quiz', moduleId: currentModule.id, itemId: currentModule.id });
    }
  };

  const handleQuizComplete = (quizId: string, score: number) => {
    setQuizScores((prev) => ({ ...prev, [quizId]: score }));

    // Only mark quiz as completed and move on if score is 80% or higher
    if (score >= 80) {
        setCompletedQuizzes((prev) => new Set(prev).add(quizId));
        const currentModuleIndex = pythonCourse.findIndex(m => m.id === quizId);
        if (currentModuleIndex > -1 && currentModuleIndex < pythonCourse.length - 1) {
            const nextModule = pythonCourse[currentModuleIndex + 1];
            // Automatically move to the next module's first lesson
            setActiveItem({ type: 'lesson', moduleId: nextModule.id, itemId: nextModule.lessons[0].id });
        }
    }
  };

  const getActiveContent = (): {
    module: Module | undefined;
    lesson: Lesson | undefined;
    quiz: Module["quiz"] | undefined;
  } => {
    if (!activeItem) return { module: undefined, lesson: undefined, quiz: undefined };
    const module = pythonCourse.find((m) => m.id === activeItem.moduleId);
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
            Kezdd meg interaktív utazásodat a Python programozás világában! Válassz egy leckét a bal oldali menüből a kezdéshez.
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

            <div className="flex-grow overflow-auto p-6">
                {lesson && (
                  <LessonView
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
            course={pythonCourse}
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
            {/* A jövőbeli fejlécelemek ide kerülhetnek */}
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
