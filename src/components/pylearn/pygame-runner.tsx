"use client";

import type { Lesson } from "@/lib/courses";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Loader2 } from "lucide-react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from 'prismjs/components/prism-core';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-python';
import React, { useEffect, useRef, useState, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface PygameRunnerProps {
  lesson: Lesson;
  isCompleted: boolean;
  onComplete: () => void;
  onNextLesson: () => void;
  isLastLessonInModule: boolean;
}

export function PygameRunner({
  lesson,
  isCompleted,
  onComplete,
  onNextLesson,
  isLastLessonInModule,
}: PygameRunnerProps) {
    const { toast } = useToast();
    const [code, setCode] = React.useState(lesson.content.find(c => c.type === 'code')?.code || '');
    const [isRunning, setIsRunning] = React.useState(false);
    const [isPyScriptReady, setIsPyScriptReady] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const terminalRef = useRef<HTMLDivElement>(null);
    const gameContainerId = `game-container-${lesson.id}`;

    // Reset component state when lesson changes
    useEffect(() => {
        setIsRunning(false);
        setIsLoading(false);
        setCode(lesson.content.find(c => c.type === 'code')?.code || '');
        if (terminalRef.current) {
            terminalRef.current.innerHTML = '';
        }
        const gameContainer = document.getElementById(gameContainerId);
        if (gameContainer) {
            gameContainer.innerHTML = '';
        }
    }, [lesson, gameContainerId]);

    // Check for PyScript readiness
    useEffect(() => {
        if (window.pyscript) {
            setIsPyScriptReady(true);
        } else {
            const handleReady = () => setIsPyScriptReady(true);
            window.addEventListener('py:ready', handleReady, { once: true });
            return () => window.removeEventListener('py:ready', handleReady);
        }
    }, []);

    const handleRunCode = useCallback(async () => {
        if (!isPyScriptReady || isLoading) return;

        setIsLoading(true);
        setIsRunning(true);
        if (terminalRef.current) {
            terminalRef.current.innerHTML = '';
        }
        
        // Ensure the game container is empty before running
        const gameContainer = document.getElementById(gameContainerId);
        if (gameContainer) {
            gameContainer.innerHTML = '';
        }

        // More robustly modify the code to target the output div
        const modifiedCode = code.replace(
            /pygame\.display\.set_mode\((.*?)\)/,
            `pygame.display.set_mode($1, target="${gameContainerId}")`
        );
        
        try {
            await window.pyscript.run(modifiedCode);

            if (!isCompleted) {
                onComplete();
                toast({
                    title: "Lecke teljesítve!",
                    description: "Sikeresen futtattad a kódot. Mehetsz a következőre!",
                });
            }
        } catch (error) {
             console.error("PyScript execution error:", error);
             if (terminalRef.current) {
                const errorMessage = (error as Error).message;
                terminalRef.current.innerText = errorMessage;
            }
        } finally {
            setIsLoading(false);
        }
    }, [code, gameContainerId, isPyScriptReady, isLoading, isCompleted, onComplete, toast]);

  return (
    <div className="grid md:grid-cols-2 h-full">
        {/* Left side: Instructions */}
        <div className="prose prose-lg max-w-none dark:prose-invert p-6 overflow-y-auto">
            {lesson.content.map((item, index) => {
                if (item.type === "paragraph") {
                return (
                    <p key={index} className="text-foreground/90 mb-4 text-base leading-relaxed whitespace-pre-wrap">
                    {item.text}
                    </p>
                );
                }
                return null;
            })}
        </div>

        {/* Right side: Editor and Game Output */}
        <div className="flex flex-col h-full border-l">
            {/* Code Editor */}
            <div className="flex-grow flex flex-col relative">
                 <div className="p-2 border-b flex items-center justify-between bg-secondary/30">
                    <p className="text-sm font-semibold ml-2">kód.py</p>
                     <Button onClick={handleRunCode} size="sm" disabled={!isPyScriptReady || isLoading}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
                        {isLoading ? 'Fut...' : (isPyScriptReady ? 'Futtatás' : 'PyScript töltése...')}
                    </Button>
                 </div>
                 <div className="code-editor flex-grow">
                    <Editor
                        value={code}
                        onValueChange={newCode => setCode(newCode)}
                        highlight={(code) => highlight(code, languages.python, 'python')}
                        padding={16}
                        className="h-full"
                        disabled={!isPyScriptReady || isLoading}
                    />
                 </div>
            </div>
            
            {/* Game Output */}
            <div className="flex-shrink-0 h-[400px] border-t bg-black flex flex-col">
                <div className="p-2 border-b border-gray-700 flex items-center justify-between text-white">
                    <p className="text-sm font-semibold ml-2">Kimenet</p>
                    <div className={cn("w-3 h-3 rounded-full", isRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-500')}></div>
                </div>
                 <div id={gameContainerId} className="w-full h-full relative bg-gray-900">
                    {!isRunning && (
                         <div className="absolute inset-0 flex flex-col items-center justify-center h-full text-gray-400 z-10">
                            <Play className="w-16 h-16 mb-4" />
                            {isPyScriptReady ? 
                                <p>Nyomd meg a 'Futtatás' gombot a játék indításához.</p> :
                                <p>PyScript környezet betöltése...</p>
                            }
                        </div>
                    )}
                 </div>
                 <div ref={terminalRef} className="absolute bottom-1/3 text-xs text-red-400 p-2 bg-black/50 z-20 pointer-events-none font-mono whitespace-pre-wrap">
                 </div>
            </div>
             <div className="p-4 border-t bg-secondary/30 flex justify-end">
                <Button onClick={onNextLesson} size="lg" variant="accent" disabled={!isCompleted}>
                    <span>{isLastLessonInModule ? 'Tovább a kvízre' : 'Következő lecke'}</span>
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </div>
        </div>
    </div>
  );
}
