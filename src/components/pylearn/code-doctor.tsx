
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Sparkles, Terminal, Bot } from 'lucide-react';
import { diagnoseCode } from '@/ai/flows/code-doctor-flow';
import { Skeleton } from '../ui/skeleton';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useUser } from '@/firebase/auth/use-user';
import { Label } from '../ui/label';

export function CodeDoctor() {
  const [code, setCode] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useUser();

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    setIsLoading(true);
    setError(null);
    setAnalysis('');

    try {
      const result = await diagnoseCode({
        code,
        userName: user?.displayName?.split(' ')[0] || undefined
      });
      setAnalysis(result);
    } catch (err) {
      console.error(err);
      setError('Hiba történt az elemzés során. Kérlek, próbáld újra később.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-headline">
          <Sparkles className="h-6 w-6 text-primary" />
          Kóddoktor
        </CardTitle>
        <CardDescription>
          Illeszd be a Python kódodat, és az AI elmagyarázza, hogyan működik, vagy segít megtalálni a hibákat.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className='space-y-2'>
            <Label htmlFor="code-to-diagnose">Elemzendő kód</Label>
            <Textarea
                id="code-to-diagnose"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`# Példa:\ndef koszont(nev):\n    print("Szia, " + nev)\n\nkoszont("Világ")`}
                className="min-h-[400px] font-mono text-sm bg-secondary/50"
                disabled={isLoading}
            />
        </div>

        <div className="flex justify-end">
          <Button onClick={handleAnalyze} disabled={isLoading || !code.trim()}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Kód Elemzése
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
                <Bot className="h-5 w-5" />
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
