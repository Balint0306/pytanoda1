'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Beaker, Terminal, Bot } from 'lucide-react';
import { testCode } from '@/ai/flows/code-tester-flow';
import { Skeleton } from '../ui/skeleton';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useUser } from '@/firebase/auth/use-user';
import { Label } from '../ui/label';

export function CodeTester() {
  const [code, setCode] = useState('');
  const [task, setTask] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useUser();

  const handleAnalyze = async () => {
    if (!code.trim() || !task.trim()) {
        setError('Kérlek, add meg a feladat leírását és a tesztelendő kódot is.');
        return;
    };
    setIsLoading(true);
    setError(null);
    setAnalysis('');

    try {
      const result = await testCode({
        code,
        taskDescription: task,
        userName: user?.displayName?.split(' ')[0] || undefined
      });
      setAnalysis(result);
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
          Add meg a feladatot, illeszd be a kódodat, és az AI leteszteli, hogy a megoldásod helyes-e.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className='space-y-2'>
          <Label htmlFor="task-description">Feladat leírása</Label>
          <Textarea
            id="task-description"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder={`Pl.: Írj egy függvényt, ami összead két számot.`}
            className="min-h-[100px] text-sm"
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
            className="min-h-[150px] font-mono text-sm bg-secondary/50"
            disabled={isLoading}
          />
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
            <div className="space-y-4">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </div>
        )}

        {analysis && !isLoading && (
          <div>
            <h3 className="font-bold text-lg mb-2 font-headline flex items-center gap-2">
                <Bot className="h-5 w-5"/>
                AI Elemzés:
            </h3>
            <div className="prose prose-sm dark:prose-invert max-w-none p-4 bg-secondary/50 rounded-md">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{analysis}</ReactMarkdown>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
