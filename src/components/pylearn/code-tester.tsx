'use client';

import * as React from 'react';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Beaker, Terminal, Bot, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';
import { testCode } from '@/ai/flows/code-tester-flow';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useUser } from '@/firebase/auth/use-user';
import { Label } from '../ui/label';
import { cn } from '@/lib/utils';
import { Checkbox } from '../ui/checkbox';

type TraceStep = {
  type: 'input' | 'output' | 'info';
  content: string;
};

type TestResult = {
  isCorrect: boolean;
  trace: TraceStep[];
  feedback: string;
};

function AnimatedConsole({ trace }: { trace: TraceStep[] }) {
  const [visibleTrace, setVisibleTrace] = useState<TraceStep[]>([]);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisibleTrace([]);
    let i = 0;
    const interval = setInterval(() => {
      if (i < trace.length) {
        setVisibleTrace(prev => [...prev, trace[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 300); // Animation delay

    return () => clearInterval(interval);
  }, [trace]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleTrace]);

  return (
    <div className="bg-gray-900 text-white font-mono text-sm rounded-lg p-4 h-64 overflow-y-auto" ref={scrollRef}>
      {visibleTrace.map((step, index) => {
        if (!step) return null;
        const isInput = step.type === 'input';
        const parts = isInput ? step.content.split('>') : [step.content];
        const promptText = isInput ? parts[0] + '>' : '';
        const inputText = isInput ? parts.slice(1).join('>') : '';

        return (
          <div key={index} className="flex items-center whitespace-pre-wrap">
            <ChevronRight className="w-4 h-4 mr-2 text-gray-500 flex-shrink-0" />
            {isInput ? (
              <span>
                <span className="text-gray-400">{promptText}</span>
                <span className="text-cyan-400">{inputText}</span>
              </span>
            ) : (
              <span className={cn(step.type === 'info' ? 'text-gray-400 italic' : 'text-white')}>
                {step.content}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

const concepts = [
    { id: 'valtozok', label: 'Változók és Típusok' },
    { id: 'muveletek', label: 'Műveletek' },
    { id: 'input', label: 'Felhasználói Bemenet (input)' },
    { id: 'if', label: 'Elágazások (if/elif/else)' },
    { id: 'while', label: 'While-ciklus' },
    { id: 'for', label: 'For-ciklus és Range' },
    { id: 'list', label: 'Listák' },
    { id: 'dict', label: 'Szótárak (Dictionary)' },
    { id: 'tuple', label: 'Tuple-ök' },
    { id: 'set', label: 'Halmazok (Set)' },
    { id: 'def', label: 'Függvények (def)' },
    { id: 'oop', label: 'Osztályok (OOP)' },
]

export function CodeTester() {
  const [code, setCode] = useState('');
  const [task, setTask] = useState('');
  const [result, setResult] = useState<TestResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useUser();
  const [selectedConcepts, setSelectedConcepts] = useState<string[]>([]);

  const handleConceptChange = (conceptId: string) => {
    setSelectedConcepts(prev => 
        prev.includes(conceptId) 
        ? prev.filter(c => c !== conceptId)
        : [...prev, conceptId]
    );
  }

  const handleAnalyze = async () => {
    if (!code.trim() || !task.trim()) {
        setError('Kérlek, add meg a feladat leírását és a tesztelendő kódot is.');
        return;
    };
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const result = await testCode({
        code,
        taskDescription: task,
        userName: user?.displayName?.split(' ')[0] || undefined,
        allowedConcepts: selectedConcepts
      });
      setResult(result);
    } catch (err) {
      console.error(err);
      setError('Hiba történt a tesztelés során. Kérlek, próbáld újra később.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-headline">
          <Beaker className="h-6 w-6 text-primary" />
          Kód Teszter
        </CardTitle>
        <CardDescription>
          Add meg a feladatot, a kódot, válaszd ki a megengedett eszközöket, és az AI leteszteli a megoldásod.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
            <Label>Engedélyezett Koncepciók</Label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4 border rounded-md">
                {concepts.map(concept => (
                    <div key={concept.id} className="flex items-center space-x-2">
                        <Checkbox 
                            id={`concept-${concept.id}`} 
                            checked={selectedConcepts.includes(concept.id)}
                            onCheckedChange={() => handleConceptChange(concept.id)}
                            disabled={isLoading}
                        />
                        <Label htmlFor={`concept-${concept.id}`} className="text-sm font-medium leading-none cursor-pointer">
                            {concept.label}
                        </Label>
                    </div>
                ))}
            </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
            <div className='space-y-2'>
                <Label htmlFor="task-description">Feladat leírása</Label>
                <Textarea
                    id="task-description"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder={`Pl.: Írj egy függvényt, ami összead két számot.`}
                    className="min-h-[400px] text-sm"
                    disabled={isLoading}
                />
            </div>
            <div className='space-y-2'>
                <Label htmlFor="code-to-test">Tesztelendő kód</Label>
                <Textarea
                    id="code-to-test"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder={`def osszead(a, b):\n    return a + b`}
                    className="min-h-[400px] font-mono text-sm bg-secondary/50"
                    disabled={isLoading}
                />
            </div>
        </div>


        <div className="flex justify-end">
          <Button onClick={handleAnalyze} disabled={isLoading || !code.trim() || !task.trim()}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Beaker className="mr-2 h-4 w-4" />
            )}
            Teszt Futtatása
          </Button>
        </div>

        {error && (
          <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Hiba</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        {isLoading && (
            <div className='space-y-4'>
                <h3 className="font-bold text-lg font-headline flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Tesztelek...
                </h3>
                <div className="bg-gray-900 text-white font-mono text-sm rounded-lg p-4 h-64">
                    <p className='flex items-center'><ChevronRight className="w-4 h-4 mr-2 text-gray-500 flex-shrink-0" />A tesztkörnyezet előkészítése...</p>
                </div>
            </div>
        )}

        {result && !isLoading && (
          <div className='space-y-6'>
            <div>
                <h3 className="font-bold text-lg mb-2 font-headline flex items-center gap-2">
                    <Terminal className="h-5 w-5" />
                    Szimulált Konzol
                </h3>
                <AnimatedConsole trace={result.trace} />
            </div>
            <div>
                <h3 className="font-bold text-lg mb-2 font-headline flex items-center gap-2">
                    <Bot className="h-5 w-5"/>
                    AI Értékelés
                </h3>
                 <Alert variant={result.isCorrect ? 'default' : 'destructive'} className={cn('max-w-none', result.isCorrect ? "bg-green-500/10 border-green-500/50" : "bg-red-500/10 border-red-500/50")}>
                    {result.isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                    <AlertTitle>{result.isCorrect ? 'Sikeres Teszt' : 'Sikertelen Teszt'}</AlertTitle>
                    <AlertDescription className="prose prose-sm dark:prose-invert max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{result.feedback}</ReactMarkdown>
                    </AlertDescription>
                </Alert>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
