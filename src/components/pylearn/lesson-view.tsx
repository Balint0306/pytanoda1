"use client";

import type { Lesson } from "@/lib/courses";
import { Button } from "@/components/ui/button";
import { Check, Code, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { TaskChecker } from "./task-checker";

interface LessonViewProps {
  lesson: Lesson;
  isCompleted: boolean;
  onComplete: () => void;
}

export function LessonView({
  lesson,
  isCompleted,
  onComplete,
}: LessonViewProps) {
  const { toast } = useToast();

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Vágólapra másolva!",
      description: "A kód sikeresen a vágólapra került.",
    });
  };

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
        <TaskChecker task={lesson.task} onTaskCorrect={onComplete} />
      </div>

      <div className="mt-12">
        <Button
          variant="accent"
          size="lg"
          onClick={onComplete}
          disabled={isCompleted}
        >
          {isCompleted ? (
            <>
              <Check className="mr-2" /> Befejezve
            </>
          ) : (
            "Lecke befejezése (manuális)"
          )}
        </Button>
         <p className="text-sm text-muted-foreground mt-2">
            A lecke automatikusan befejezettnek minősül, ha helyesen oldod meg a feladatot.
         </p>
      </div>
    </div>
  );
}
