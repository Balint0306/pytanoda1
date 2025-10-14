"use client";

import type { Lesson } from "@/lib/courses";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { TaskChecker } from "./task-checker";
import { generateTask } from "@/ai/flows/generate-task-flow";
import * as React from "react";
import { Skeleton } from "../ui/skeleton";
import { type LessonTask } from "@/lib/courses";
import { useToast } from "@/hooks/use-toast";

interface LessonViewProps {
  lesson: Lesson;
  isCompleted: boolean;
  onComplete: () => void;
  onNextLesson: () => void;
  isLastLessonInModule: boolean;
}

export function LessonView({
  lesson,
  isCompleted,
  onComplete,
  onNextLesson,
  isLastLessonInModule,
}: LessonViewProps) {
  const { toast } = useToast();
  const [task, setTask] = React.useState<LessonTask | null>(null);
  const [isGenerating, setIsGenerating] = React.useState(true);
  const [key, setKey] = React.useState(lesson.id);

  const handleTaskCorrect = () => {
    if (!isCompleted) {
      onComplete();
    }
  };

  const generateNewTask = React.useCallback(async (isInitial = false) => {
    if (!isInitial) {
      setIsGenerating(true);
      setTask(null);
    }
    try {
      const lessonContent = lesson.content
        .map((c) =>
          c.type === "paragraph"
            ? c.text
            : `\`\`\`python\n${c.code}\n\`\`\``
        )
        .join("\n");
      const generatedTask = await generateTask({
        lessonTitle: lesson.title,
        lessonContent: lessonContent,
      });
      setTask(generatedTask);
      setKey(`${lesson.id}-${Date.now()}`); // Force re-mount of TaskChecker
    } catch (error) {
      console.error("Failed to generate task:", error);
      toast({
        variant: "destructive",
        title: "Hiba történt!",
        description: "Nem sikerült új feladatot generálni. Kérlek, próbáld újra.",
      });
    } finally {
      setIsGenerating(false);
    }
  }, [lesson, toast]);
  
  React.useEffect(() => {
    // Generate a task when the lesson changes
    setIsGenerating(true);
    generateNewTask(true);
  }, [lesson.id, generateNewTask]);


  return (
    <div className="prose prose-lg max-w-none dark:prose-invert">
      {lesson.content.map((item, index) => {
        if (item.type === "paragraph") {
          return (
            <p key={index} className="text-foreground/90 mb-4 text-base leading-relaxed">
              {item.text}
            </p>
          );
        }
        if (item.type === "code") {
          return (
            <div key={index} className="relative my-6">
              <pre className="bg-slate-900 text-white rounded-lg p-4 font-code text-sm overflow-x-auto">
                <code>{item.code}</code>
              </pre>
            </div>
          );
        }
        return null;
      })}

      <div className="mt-12 not-prose">
        {isGenerating && (
          <div className="border bg-card text-card-foreground rounded-xl shadow-md p-6">
            <Skeleton className="h-8 w-1/3 mb-4" />
            <Skeleton className="h-4 w-full mb-6" />
            <Skeleton className="h-32 w-full" />
          </div>
        )}
        {task && !isGenerating && <TaskChecker task={task} onTaskCorrect={handleTaskCorrect} key={key} />}

        <div className="flex items-center gap-4 mt-8">
            <Button onClick={() => generateNewTask(false)} disabled={isGenerating} variant="outline" size="lg">
                {isGenerating ? "Generálás..." : "Új feladat kérése"}
            </Button>
            <Button onClick={onNextLesson} size="lg" variant="accent" disabled={!isCompleted}>
                <span>{isLastLessonInModule ? 'Tovább a kvízre' : 'Következő lecke'}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
        </div>
         {!isCompleted && <p className="text-sm text-muted-foreground mt-2">A továbbhaladáshoz oldd meg a fenti feladatot helyesen!</p>}
      </div>
    </div>
  );
}
