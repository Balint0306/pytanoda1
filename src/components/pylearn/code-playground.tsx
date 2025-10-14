"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Copy, Play, Trash2 } from "lucide-react";
import * as React from "react";

interface CodePlaygroundProps {
  code: string;
  setCode: (code: string) => void;
}

export function CodePlayground({ code, setCode }: CodePlaygroundProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Kód másolva!",
    });
  };

  const handleRun = () => {
    toast({
      title: "Figyelem!",
      description: "A kód futtatása nem működik ebben az interaktív demóban.",
      variant: "default",
    });
  };

  const handleClear = () => {
    setCode("");
  };

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex-shrink-0 flex items-center justify-between">
        <h2 className="font-headline text-xl font-semibold">
          Python Játszótér
        </h2>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={handleClear}>
            <Trash2 className="mr-2 h-4 w-4" />
            Törlés
          </Button>
          <Button variant="secondary" size="sm" onClick={handleCopy}>
            <Copy className="mr-2 h-4 w-4" />
            Másolás
          </Button>
          <Button variant="accent" size="sm" onClick={handleRun}>
            <Play className="mr-2 h-4 w-4" />
            Futtatás
          </Button>
        </div>
      </div>
      <div className="flex-grow">
        <Textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Írd ide a Python kódodat..."
          className="w-full h-full p-4 font-code text-base bg-slate-900 text-white rounded-lg border-slate-700 focus-visible:ring-primary resize-none"
        />
      </div>
    </div>
  );
}
