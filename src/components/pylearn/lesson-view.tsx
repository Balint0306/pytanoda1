"use client";

import type { Lesson, LessonTask } from "@/lib/courses";
import { Button } from "@/components/ui/button";
import { ArrowRight, RefreshCw } from "lucide-react";
import { TaskChecker } from "./task-checker";
import { generateTask } from "@/ai/flows/generate-task-flow";
import * as React from "react";
import { Skeleton } from "../ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { type Difficulty } from "@/lib/types";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useCallback } from "react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from 'react-simple-code-editor/lib/core';
import 'react-simple-code-editor/lib/themes/prism-tomorrow.css';
import 'prismjs/components/prism-python.min.js';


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
  const [taskKey, setTaskKey] = React.useState(lesson.id);
  const [difficulty, setDifficulty] = React.useState<Difficulty>("easy");

  const handleTaskCorrect = () => {
    if (!isCompleted) {
      onComplete();
    }
  };
  
  const runTaskGeneration = useCallback(async (newDifficulty: Difficulty) => {
    setIsGenerating(true);
    setTask(null); // Clear previous task immediately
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
        difficulty: newDifficulty,
      });

      setTask(generatedTask);
      setTaskKey(`${lesson.id}-${newDifficulty}-${Date.now()}`);

    } catch (error) {
      console.error("Failed to generate task:", error);
      toast({
        variant: "destructive",
        title: "Hiba történt!",
        description: "Nem sikerült új feladatot generálni. Kérlek, próbáld újra.",
      });
      setTask(null); // Ensure no broken task is displayed
    } finally {
      setIsGenerating(false);
    }
  }, [lesson.id, lesson.title, lesson.content, toast]);


  // Effect for initial task generation when lesson changes
  React.useEffect(() => {
    setDifficulty('easy');
    runTaskGeneration('easy');
  }, [lesson.id, runTaskGeneration]);


  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    setDifficulty(newDifficulty);
    runTaskGeneration(newDifficulty);
  }

  const handleRegenerateClick = () => {
    runTaskGeneration(difficulty);
  }

  return (
    <div className="prose prose-lg max-w-none dark:prose-invert">
      {lesson.content.map((item, index) => {
        if (item.type === "paragraph") {
          return (
            <p key={index} className="text-foreground/90 mb-4 text-base leading-relaxed whitespace-pre-wrap">
              {item.text}
            </p>
          );
        }
        if (item.type === "code") {
          return (
             <div key={index} className="code-editor my-6 not-prose">
                <Editor
                    value={item.code}
                    onValueChange={() => {}}
                    highlight={(code) => highlight(code, languages.python, 'python')}
                    padding={16}
                    readOnly
                    className="min-h-fit"
                />
            </div>
          );
        }
        return null;
      })}

      <div className="mt-12 not-prose">
        <div className="flex items-end gap-2 mb-6">
            <div className="grid w-full max-w-[200px] items-center gap-1.5">
                <Label htmlFor="difficulty">Nehézség</Label>
                 <Select value={difficulty} onValueChange={(value) => handleDifficultyChange(value as Difficulty)} disabled={isGenerating}>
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
            <Button variant="outline" size="icon" onClick={handleRegenerateClick} disabled={isGenerating} aria-label="Új feladat generálása">
                <RefreshCw className="h-4 w-4" />
            </Button>
        </div>


        {isGenerating && (
          <div className="border bg-card text-card-foreground rounded-xl shadow-md p-6">
            <Skeleton className="h-8 w-1/3 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-3/4 mb-6" />
            <Skeleton className="h-32 w-full" />
          </div>
        )}
        {task && !isGenerating && <TaskChecker task={task} onTaskCorrect={handleTaskCorrect} key={taskKey} />}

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
