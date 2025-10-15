"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CornerDownLeft, MessageSquare, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { ScrollArea } from "../ui/scroll-area";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { PyLearnLogo } from "../icons/pylearn-logo";
import { type Lesson } from "@/lib/courses";
import { getLessonContext, askQuestion } from "@/ai/flows/chat-flow";
import { type ChatHistory } from "@/lib/types";
import { Skeleton } from "../ui/skeleton";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';


interface ChatAssistantProps {
    lesson: Lesson | undefined;
}

export function ChatAssistant({ lesson }: ChatAssistantProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [history, setHistory] = React.useState<ChatHistory[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);


  React.useEffect(() => {
    setHistory([]);
  }, [lesson]);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if(viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  };

  React.useEffect(() => {
    if(isOpen) {
        setTimeout(scrollToBottom, 100);
    }
  }, [history, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatHistory = { role: "user", content: input };
    setHistory(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
        const lessonContext = lesson ? await getLessonContext(lesson) : "Általános Python kérdések.";
        const response = await askQuestion({
            question: input,
            history: history,
            context: lessonContext,
        });
        const assistantMessage: ChatHistory = { role: "assistant", content: response };
        setHistory(prev => [...prev, assistantMessage]);
    } catch (error) {
        console.error("AI chat error:", error);
        const errorMessage: ChatHistory = { role: "assistant", content: "Sajnálom, hiba történt. Kérlek, próbáld újra később." };
        setHistory(prev => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="accent"
          size="icon"
          className="rounded-full w-16 h-16 fixed bottom-6 right-6 shadow-lg z-50"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
          <span className="sr-only">AI Segéd</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        className="w-[440px] h-[634px] p-0 mr-4 mb-2 flex flex-col"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">AI Segéd</h3>
          <p className="text-sm text-muted-foreground">
            {lesson?.title ?? "Általános"}
          </p>
        </div>

        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="p-4 space-y-4">
            {history.map((message, index) => (
              <div key={index} className={cn("flex items-start gap-3", message.role === 'user' ? 'justify-end' : 'justify-start')}>
                {message.role === 'assistant' && (
                    <Avatar className="w-8 h-8 border">
                        <div className="w-full h-full flex items-center justify-center bg-primary">
                            <PyLearnLogo className="w-5 h-5 text-primary-foreground" />
                        </div>
                    </Avatar>
                )}
                 <div className={cn("rounded-lg px-3 py-2 max-w-[80%]", message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary')}>
                    <article className="prose prose-sm dark:prose-invert">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
                    </article>
                </div>
                 {message.role === 'user' && (
                    <Avatar className="w-8 h-8">
                        <AvatarFallback>TE</AvatarFallback>
                    </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
                 <div className="flex items-start gap-3 justify-start">
                    <Avatar className="w-8 h-8 border">
                        <div className="w-full h-full flex items-center justify-center bg-primary">
                            <PyLearnLogo className="w-5 h-5 text-primary-foreground" />
                        </div>
                    </Avatar>
                    <div className="rounded-lg px-3 py-2 bg-secondary w-2/3">
                        <Skeleton className="h-4 w-1/2 mb-2" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                 </div>
            )}
            {history.length === 0 && !isLoading && (
                <div className="text-center text-muted-foreground p-8">
                    <MessageSquare className="mx-auto h-12 w-12 mb-4" />
                    <p>Van kérdésed a leckével kapcsolatban? <br /> Tedd fel bátran!</p>
                </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 border-t">
          <form onSubmit={handleSubmit} className="relative">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Írj üzenetet..."
              className="pr-16"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    handleSubmit(e);
                }
              }}
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute top-1/2 right-3 -translate-y-1/2"
              disabled={isLoading || !input.trim()}
            >
              <CornerDownLeft className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </PopoverContent>
    </Popover>
  );
}
