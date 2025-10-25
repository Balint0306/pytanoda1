"use client";

import * as React from "react";
import { type LessonTask } from "@/lib/courses";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { CheckCircle2, Loader, Sparkles, XCircle } from "lucide-react";
import { checkTask } from "@/ai/flows/task-check-flow";
import { type TaskCheckResult } from "@/lib/types";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { cn } from "@/lib/utils";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-python';
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useUser } from "@/firebase/auth/use-user";


interface TaskCheckerProps {
    task: LessonTask;
    onTaskCorrect: () => void;
}

export function TaskChecker({ task, onTaskCorrect }: TaskCheckerProps) {
    const [code, setCode] = useState(task.initialCode);
    const [result, setResult] = useState<TaskCheckResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const editorRef = React.useRef<any>(null);
    const { user } = useUser();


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
                userName: user?.displayName?.split(' ')[0] || undefined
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
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        const editor = editorRef.current?._input as HTMLTextAreaElement;
        if (!editor) return;

        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        const value = editor.value;

        // Auto-close parentheses
        if (e.key === '(') {
            e.preventDefault();
            const newValue = value.substring(0, start) + '()' + value.substring(end);
            setCode(newValue);
            setTimeout(() => {
                editor.selectionStart = editor.selectionEnd = start + 1;
            }, 0);
        }

        // Auto-close double quotes
        if (e.key === '"') {
             e.preventDefault();
            const newValue = value.substring(0, start) + '""' + value.substring(end);
            setCode(newValue);
            setTimeout(() => {
                editor.selectionStart = editor.selectionEnd = start + 1;
            }, 0);
        }
        
        if (e.key === 'Tab') {
            e.preventDefault();
            const newValue = value.substring(0, start) + '    ' + value.substring(end);
            setCode(newValue);

            setTimeout(() => {
                editor.selectionStart = editor.selectionEnd = start + 4;
                editor.focus();
            }, 0);
        }
    }


    return (
        <div className="border bg-card text-card-foreground rounded-xl shadow-md">
            <div className="p-6">
                <h3 className="font-headline text-2xl font-bold flex items-center gap-2">
                    <Sparkles className="text-primary w-6 h-6" />
                    Gyakorlati feladat
                </h3>
                <article className="prose prose-sm dark:prose-invert max-w-none mt-4">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{task.description}</ReactMarkdown>
                </article>
            </div>
            <div className="px-6 pb-6 relative">
                 <div className="code-editor s-code-editor" onKeyDown={handleKeyDown}>
                    <Editor
                        ref={editorRef}
                        value={code}
                        onValueChange={newCode => setCode(newCode)}
                        highlight={(code) => highlight(code, languages.python, 'python')}
                        padding={16}
                        disabled={isLoading}
                        className="min-h-[192px]"
                    />
                 </div>
            </div>
            
            {result && (
                <div className="px-6 pb-6">
                    <Alert variant={result.isCorrect ? "default" : "destructive"} className={cn(result.isCorrect ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500")}>
                        {result.isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                        <AlertTitle>{result.isCorrect ? "Helyes megoldás!" : "Nem tökéletes"}</AlertTitle>
                        <AlertDescription asChild>
                           <div className="prose prose-sm dark:prose-invert">
                             <ReactMarkdown remarkPlugins={[remarkGfm]}>{result.feedback}</ReactMarkdown>
                           </div>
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
