"use client";

import { type LessonTask } from "@/lib/courses";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { CheckCircle2, Loader, Sparkles, XCircle } from "lucide-react";
import { checkTask } from "@/ai/flows/task-check-flow";
import { type TaskCheckResult } from "@/lib/types";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { cn } from "@/lib/utils";

interface TaskCheckerProps {
    task: LessonTask;
    onTaskCorrect: () => void;
}

export function TaskChecker({ task, onTaskCorrect }: TaskCheckerProps) {
    const [code, setCode] = useState(task.initialCode);
    const [result, setResult] = useState<TaskCheckResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setCode(task.initialCode);
        setResult(null);
    }, [task]);

    const handleSubmit = async () => {
        setIsLoading(true);
        setResult(null);
        try {
            const checkResult = await checkTask({
                taskDescription: task.description,
                userCode: code,
                solution: task.solution
            });
            setResult(checkResult);
            if (checkResult.isCorrect) {
                onTaskCorrect();
            }
        } catch (error) {
            console.error("Task check failed:", error);
            setResult({
                isCorrect: false,
                feedback: "Hiba történt az ellenőrzés során. Kérlek, próbáld újra később."
            });
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div className="border bg-card text-card-foreground rounded-xl shadow-md">
            <div className="p-6">
                <h3 className="font-headline text-2xl font-bold flex items-center gap-2">
                    <Sparkles className="text-primary w-6 h-6" />
                    Gyakorlati feladat
                </h3>
                <p className="text-muted-foreground mt-2">{task.description}</p>
            </div>
            <div className="px-6 pb-6">
                 <div className="relative">
                    <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Írd ide a megoldásodat..."
                        className="w-full h-48 p-4 font-code text-base bg-slate-900 text-white rounded-lg border-slate-700 focus-visible:ring-primary resize-none"
                        disabled={isLoading}
                    />
                 </div>
            </div>
            
            {result && (
                <div className="px-6 pb-6">
                    <Alert variant={result.isCorrect ? "default" : "destructive"} className={cn(result.isCorrect ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500")}>
                        {result.isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                        <AlertTitle>{result.isCorrect ? "Helyes megoldás!" : "Nem tökéletes"}</AlertTitle>
                        <AlertDescription>
                            {result.feedback}
                        </AlertDescription>
                    </Alert>
                </div>
            )}

            <div className="p-6 border-t bg-secondary/30 rounded-b-xl flex justify-end">
                <Button onClick={handleSubmit} disabled={isLoading} variant="accent">
                    {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle2 className="mr-2 h-4 w-4" />}
                    Ellenőrzés
                </Button>
            </div>

        </div>
    )
}
