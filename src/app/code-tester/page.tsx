
'use client';

import { CodeTester } from '@/components/pylearn/code-tester';
import { PyLearnLogo } from '@/components/icons/pylearn-logo';
import Link from 'next/link';

export default function CodeTesterPage() {
  return (
    <div className="min-h-screen bg-secondary/40 flex flex-col">
       <header className="bg-background border-b sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-between p-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <PyLearnLogo className="w-8 h-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-foreground">
              PyTanoda
            </span>
          </Link>
           <Link href="/dashboard" className="text-sm font-medium text-primary hover:underline">
            Vissza a műszerfalra
          </Link>
        </div>
      </header>
      <main className="flex-grow container mx-auto p-4 md:p-8 flex items-center justify-center">
         <div className="w-full max-w-6xl">
            <CodeTester />
        </div>
      </main>
    </div>
  );
}
