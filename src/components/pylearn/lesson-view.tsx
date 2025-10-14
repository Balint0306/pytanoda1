"use client";

import type { Lesson } from "@/lib/courses";
import { Button } from "@/components/ui/button";
import { Check, Code, Copy, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { TaskChecker } from "./task-checker";
import { generateTask } from "@/ai/flows/generate-task-flow";
import * as React from "react";
import { Skeleton } from "../ui/skeleton";
import { type LessonTask } from "@/lib/courses";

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
isLastLessonInModule
}: LessonViewProps) {
  const { toast } = useToast();
  const [generatedTask, setGeneratedTask] = React.useState<LessonTask | null>(null);
  const [isGenerating, setIsGenerating] = React.useState(false);


  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Vágólapra másolva!",
      description: "A kód sikeresen a vágólapra került.",
    });
  };

  const handleGenerateTask = async () => {
    setIsGenerating(true);
    setGeneratedTask(null);
    try {
        const lessonContent = lesson.content.map(c => c.type === 'paragraph' ? c.text : `\`\`\`python\n${c.code}\n\`\`\``).join('\n');
        const task = await generateTask({
            lessonTitle: lesson.title,
            lessonContent: lessonContent,
        });
        setGeneratedTask(task);
    } catch (error) {
        console.error("Failed to generate task:", error);
        toast({
            variant: "destructive",
            title: "Hiba történt!",
            description: "Nem sikerült új feladatot generálni. Kérlek, próbáld újra."
        });
    } finally {
        setIsGenerating(false);
    }
  }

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
            <div key={index} className="relative group my-6">
              <pre className="bg-slate-900 text-white rounded-lg p-4 font-code text-sm overflow-x-auto">
                <code>{item.code}</code>
              </pre>
              <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-slate-700 h-8 px-2"
                  onClick={() => handleCopy(item.code)}
                >
                  <Copy className="mr-2 h-4 w-4" /> Másolás
                </Button>
              </div>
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
        {generatedTask && <TaskChecker task={generatedTask} onTaskCorrect={onComplete} key={generatedTask.description} />}
        
        <div className="flex items-center gap-4 mt-8">
            <Button onClick={handleGenerateTask} disabled={isGenerating} variant="outline" size="lg">
                {isGenerating ? "Generálás..." : "Új feladat generálása"}
            </Button>
            <Button onClick={onNextLesson} size="lg" variant="accent">
                <span>{isLastLessonInModule ? 'Tovább a kvízre' : 'Következő lecke'}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
        </div>
      </div>
    </div>
  );
}
