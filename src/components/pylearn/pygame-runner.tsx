"use client";

import type { Lesson } from "@/lib/courses";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Check, AlertTriangle } from "lucide-react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from 'prismjs/components/prism-core';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-python';
import React from "react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";


declare global {
    namespace JSX {
        interface IntrinsicElements {
            'py-terminal': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
            'py-script': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
                src?: string;
                'output-id'?: string;
            };
        }
    }
}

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

    const handleRunCode = () => {
        setIsRunning(true);
        // We just need to replace the content of the py-script tag
        // The pyscript runner will pick up the changes and run the code
        const pyScriptTag = document.getElementById('pygame-script-tag');
        if (pyScriptTag) {
            pyScriptTag.innerHTML = code;
        }

        // For now, let's just assume the code runs successfully and mark as complete
        // In a real scenario, we might want to capture output or errors from pyscript
        if (!isCompleted) {
            onComplete();
        }
    };
    
    // A simple effect to show a toast when the lesson is completed
    React.useEffect(() => {
        if(isCompleted) {
            toast({
                title: "Lecke teljesítve!",
                description: "Sikeresen futtattad a kódot. Mehetsz a következőre!",
            });
        }
    }, [isCompleted, toast]);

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
                     <Button onClick={handleRunCode} disabled={isRunning} size="sm">
                        <Play className="mr-2 h-4 w-4" />
                        {isRunning ? 'Fut...' : 'Futtatás'}
                    </Button>
                 </div>
                 <div className="code-editor flex-grow">
                    <Editor
                        value={code}
                        onValueChange={newCode => setCode(newCode)}
                        highlight={(code) => highlight(code, languages.python, 'python')}
                        padding={16}
                        className="h-full"
                    />
                 </div>
                 <py-script id="pygame-script-tag" output-id="pygame-output">
                    {/* Initial code is empty, will be populated on run */}
                 </py-script>
            </div>
            
            {/* Game Output */}
            <div className="flex-shrink-0 h-[400px] border-t bg-black flex flex-col">
                <div className="p-2 border-b border-gray-700 flex items-center justify-between text-white">
                    <p className="text-sm font-semibold ml-2">Kimenet</p>
                    <div className={cn("w-3 h-3 rounded-full", isRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-500')}></div>
                </div>
                 <div id="pygame-output" className="w-full h-full">
                    <py-terminal></py-terminal>
                    {!isRunning && (
                         <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <Play className="w-16 h-16 mb-4" />
                            <p>Nyomd meg a 'Futtatás' gombot a játék indításához.</p>
                        </div>
                    )}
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
