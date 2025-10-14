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
import "prismjs/themes/prism-tomorrow.css"; // Import a theme

interface TaskCheckerProps {
    task: LessonTask;
    onTaskCorrect: () => void;
}

const pythonKeywords = [
    "False", "None", "True", "and", "as", "assert", "async", "await", "break", "class", "continue",
    "def", "del", "elif", "else", "except", "finally", "for", "from", "global", "if", "import",
    "in", "is", "lambda", "nonlocal", "not", "or", "pass", "raise", "return", "try", "while",
    "with", "yield"
];
const pythonBuiltins = [
    "abs", "all", "any", "ascii", "bin", "bool", "bytearray", "bytes", "callable", "chr",
    "classmethod", "compile", "complex", "delattr", "dict", "dir", "divmod", "enumerate",
    "eval", "exec", "filter", "float", "format", "frozenset", "getattr", "globals", "hasattr",
    "hash", "help", "hex", "id", "input", "int", "isinstance", "issubclass", "iter", "len",
    "list", "locals", "map", "max", "memoryview", "min", "next", "object", "oct", "open",
    "ord", "pow", "print", "property", "range", "repr", "reversed", "round", "set", "setattr",
    "slice", "sorted", "staticmethod", "str", "sum", "super", "tuple", "type", "vars", "zip",
    "__import__"
];
const allSuggestions = [...pythonKeywords, ...pythonBuiltins];

export function TaskChecker({ task, onTaskCorrect }: TaskCheckerProps) {
    const [code, setCode] = useState(task.initialCode);
    const [result, setResult] = useState<TaskCheckResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [suggestions, setSuggestions] = useState<string[]>([]);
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

    const handleValueChange = (newCode: string) => {
        setCode(newCode);
        const currentWord = newCode.slice(newCode.lastIndexOf(' ') + 1);
        if (currentWord) {
            const newSuggestions = allSuggestions.filter(s => s.startsWith(currentWord));
            setSuggestions(newSuggestions.slice(0, 5));
        } else {
            setSuggestions([]);
        }
    };
    
    const applySuggestion = (suggestion: string) => {
        const lastSpaceIndex = code.lastIndexOf(' ');
        const newCode = code.slice(0, lastSpaceIndex + 1) + suggestion + ' ';
        setCode(newCode);
        setSuggestions([]);
        editorRef.current._input.focus();
    };

    const insertChar = (charPair: string) => {
        if (!editorRef.current) return;
        const input = editorRef.current._input as HTMLTextAreaElement;
        const start = input.selectionStart;
        const end = input.selectionEnd;
        const value = code;

        const newValue = value.substring(0, start) + charPair[0] + value.substring(start, end) + charPair[1] + value.substring(end);
        setCode(newValue);

        setTimeout(() => {
            input.selectionStart = input.selectionEnd = start + 1;
        }, 0);
    }
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === '(') {
            e.preventDefault();
            insertChar('()');
        } else if (e.key === '"') {
            e.preventDefault();
            insertChar('""');
        } else if (e.key === "'") {
            e.preventDefault();
            insertChar("''");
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
                 <div className="code-editor" onKeyDown={handleKeyDown}>
                    <Editor
                        ref={editorRef}
                        value={code}
                        onValueChange={handleValueChange}
                        highlight={(code) => highlight(code, languages.python, 'python')}
                        padding={16}
                        disabled={isLoading}
                        className="min-h-[192px]"
                    />
                 </div>
                 {suggestions.length > 0 && (
                    <div className="absolute z-10 bg-slate-700 border border-slate-600 rounded-md shadow-lg mt-1 p-1">
                        {suggestions.map((s, i) => (
                            <div key={i} onMouseDown={(e) => { e.preventDefault(); applySuggestion(s); }} className="px-3 py-1 cursor-pointer hover:bg-slate-600 rounded-sm text-white text-sm">
                                {s}
                            </div>
                        ))}
                    </div>
                )}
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
