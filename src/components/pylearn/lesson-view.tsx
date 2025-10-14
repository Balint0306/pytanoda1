"use client";

import type { Lesson, LessonTask } from "@/lib/courses";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { TaskChecker } from "./task-checker";
import { generateTask } from "@/ai/flows/generate-task-flow";
import * as React from "react";
import { Skeleton } from "../ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { type Difficulty } from "@/lib/types";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";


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
  const [difficulty, setDifficulty] = React.useState<Difficulty>("easy");

  // This ref helps to prevent calling onComplete multiple times for the same task.
  const isTaskCorrectlySolved = React.useRef(false);

  const handleTaskCorrect = () => {
    // Only call onComplete if the task has not been marked as solved before.
    if (!isTaskCorrectlySolved.current) {
      onComplete();
      isTaskCorrectlySolved.current = true;
    }
  };

  const generateNewTask = React.useCallback(async (isInitial = false) => {
    setIsGenerating(true);
    // Reset the solved status for the new task
    isTaskCorrectlySolved.current = false; 

    if (!isInitial) {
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
        difficulty: difficulty,
      });
      setTask(generatedTask);
      setKey(`${lesson.id}-${difficulty}-${Date.now()}`); // Force re-mount of TaskChecker with new difficulty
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
  }, [lesson, toast, difficulty]);
  
  // This useEffect will run when the lesson ID changes, to generate the first task.
  React.useEffect(() => {
    generateNewTask(true);
  }, [lesson.id]);
  
  // This useEffect will run when the user changes the difficulty.
  // We use a separate effect to avoid re-triggering on initial render.
  const isInitialMount = React.useRef(true);
  React.useEffect(() => {
    if (isInitialMount.current) {
        isInitialMount.current = false;
        return;
    }
    generateNewTask(false);
  }, [difficulty]);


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
                <code className="!text-white">{item.code}</code>
              </pre>
            </div>
          );
        }
        return null;
      })}

      <div className="mt-12 not-prose">
        <div className="flex items-center gap-4 mb-6">
            <div className="grid w-full max-w-[200px] items-center gap-1.5">
                <Label htmlFor="difficulty">Nehézség</Label>
                 <Select value={difficulty} onValueChange={(value) => setDifficulty(value as Difficulty)} disabled={isGenerating}>
                    <SelectTrigger id="difficulty">
                        <SelectValue placeholder="Nehézség" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="easy">Könnyű</SelectItem>
                        <SelectItem value="medium">Közepes</SelectItem>
                        <SelectItem value="hard">Nehéz</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>


        {isGenerating && (
          <div className="border bg-card text-card-foreground rounded-xl shadow-md p-6">
            <Skeleton className="h-8 w-1/3 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-3/4 mb-6" />
            <Skeleton className="h-32 w-full" />
          </div>
        )}
        {task && !isGenerating && <TaskChecker task={task} onTaskCorrect={handleTaskCorrect} key={key} />}

        <div className="flex items-center gap-4 mt-8">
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
