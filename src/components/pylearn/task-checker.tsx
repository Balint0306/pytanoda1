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
import { highlight, languages } from "prismjs";
import "prismjs/components/prism-python";


interface TaskCheckerProps {
    task: LessonTask;
    onTaskCorrect: () => void;
}

export function TaskChecker({ task, onTaskCorrect }: TaskCheckerProps) {
    const [code, setCode] = useState(task.initialCode);
    const [result, setResult] = useState<TaskCheckResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const editorRef = React.useRef<any>(null);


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
    
    const insertText = (insertion: string, offset = 0) => {
        if (!editorRef.current) return;
        const input = editorRef.current._input as HTMLTextAreaElement;
        const start = input.selectionStart;
        const end = input.selectionEnd;
        const value = code;

        const newValue = value.substring(0, start) + insertion + value.substring(end);
        setCode(newValue);

        setTimeout(() => {
            input.selectionStart = input.selectionEnd = start + insertion.length + offset;
        }, 0);
    }
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const input = editorRef.current._input as HTMLTextAreaElement;
            const start = input.selectionStart;
            const value = code;
            
            const textBeforeCursor = value.substring(0, start);
            const lastWord = textBeforeCursor.split(/[\s\n]+/).pop() || '';

            const snippets: Record<string, string> = {
                "pri": "print()",
                "def": "def ",
                "if": "if :",
                "el": "elif :",
                "els": "else:",
                "for": "for  in :",
                "whi": "while :",
                "ret": "return ",
                "imp": "import ",
                "fro": "from ",
                "cla": "class :",
            };

            if (snippets[lastWord]) {
                const snippet = snippets[lastWord];
                const startOfWord = start - lastWord.length;
                const newValue = value.substring(0, startOfWord) + snippet + value.substring(start);
                setCode(newValue);
                
                setTimeout(() => {
                    // Place cursor inside brackets or before colon
                    const cursorOffset = snippet.includes('()') ? -1 : (snippet.endsWith(':') || snippet.endsWith(' ') ? 0 : snippet.length);
                    const finalCursorPos = startOfWord + snippet.length + cursorOffset;
                    input.selectionStart = input.selectionEnd = finalCursorPos;
                }, 0);
            } else {
                 insertText('    ');
            }

        } else if (e.key === '(') {
            e.preventDefault();
            insertText('()', -1);
        } else if (e.key === '"') {
            e.preventDefault();
            insertText('""', -1);
        } else if (e.key === "'") {
            e.preventDefault();
            insertText("''", -1);
        } else if (e.key === '[') {
            e.preventDefault();
            insertText("[]", -1);
        } else if (e.key === '{') {
            e.preventDefault();
            insertText("{}", -1);
        } else if (e.key === 'Enter') {
             const input = editorRef.current._input as HTMLTextAreaElement;
             const start = input.selectionStart;
             const value = code;
             const lineBefore = value.substring(0, start).split('\n').pop() || '';
             const indentation = lineBefore.match(/^\s*/)?.[0] || '';
             
             if(lineBefore.trim().endsWith(':')) {
                 e.preventDefault();
                 insertText('\n' + indentation + '    ');
             } else if (indentation) {
                 e.preventDefault();
                 insertText('\n' + indentation);
             }
        }
    }


    return (
        <div className="border bg-card text-card-foreground rounded-xl shadow-md">
            <div className="p-6">
                <h3 className="font-headline text-2xl font-bold flex items-center gap-2">
                    <Sparkles className="text-primary w-6 h-6" />
                    Gyakorlati feladat
                </h3>
                <p className="text-muted-foreground mt-2">{task.description}</p>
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
