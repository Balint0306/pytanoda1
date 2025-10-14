"use client";

import type { Lesson } from "@/lib/courses";
import { Button } from "@/components/ui/button";
import { Check, Code, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface LessonViewProps {
  lesson: Lesson;
  isCompleted: boolean;
  onComplete: () => void;
  onPractice: (code: string) => void;
}

export function LessonView({
  lesson,
  isCompleted,
  onComplete,
  onPractice,
}: LessonViewProps) {
  const { toast } = useToast();

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Vágólapra másolva!",
      description: "Most már beillesztheted a kódot a játszótérre.",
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
                  onClick={() => onPractice(item.code)}
                >
                  <Code className="mr-2 h-4 w-4" /> Gyakorlás
                </Button>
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
            "Megjelölés befejezettként"
          )}
        </Button>
      </div>
    </div>
  );
}
