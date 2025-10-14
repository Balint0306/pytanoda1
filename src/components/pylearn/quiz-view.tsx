"use client";

import type { Question } from "@/lib/courses";
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { CheckCircle, HelpCircle, XCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface QuizViewProps {
  quiz: Question[];
  quizId: string;
  score: number | null | undefined;
  onQuizComplete: (quizId: string, score: number) => void;
}

export function QuizView({ quiz, quizId, score, onQuizComplete }: QuizViewProps) {
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [submitted, setSubmitted] = React.useState(score !== null && score !== undefined);

  const handleAnswerChange = (questionId: string, optionId: string) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleSubmit = () => {
    let correctAnswers = 0;
    quiz.forEach((q) => {
      if (answers[q.id] === q.correctOptionId) {
        correctAnswers++;
      }
    });
    const finalScore = (correctAnswers / quiz.length) * 100;
    onQuizComplete(quizId, finalScore);
    setSubmitted(true);
  };
  
  const currentScore = submitted ? score : null;

  const renderResultAlert = () => {
      if (!submitted || typeof currentScore !== 'number') return null;

      const isPass = currentScore >= 80;

      return (
        <Alert variant={isPass ? "default" : "destructive"} className="mb-8 bg-card">
            {isPass ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
            <AlertTitle>
                {isPass ? "Gratulálunk!" : "Fejlesztésre szorul"}
            </AlertTitle>
            <AlertDescription>
                Az eredményed {currentScore.toFixed(0)}%. {isPass ? "Szép munka!" : "Nézd át az anyagot és próbáld újra."}
            </AlertDescription>
        </Alert>
      );
  }

  return (
    <div>
        {renderResultAlert()}
        
        <div className="space-y-8">
        {quiz.map((question) => {
          const userAnswer = answers[question.id];
          const isCorrect = userAnswer === question.correctOptionId;

          return (
            <Card key={question.id} className="bg-card">
              <CardHeader>
                <CardTitle className="flex items-start justify-between">
                    <span className="font-headline text-xl">{question.title || `Kérdés`}</span>
                    {submitted && (
                      isCorrect ? <CheckCircle className="text-green-500" /> : <XCircle className="text-destructive" />
                    )}
                </CardTitle>
                <CardDescription className="text-base pt-2">{question.text}</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={userAnswer}
                  onValueChange={(value) => handleAnswerChange(question.id, value)}
                  disabled={submitted}
                >
                  {question.options.map((option) => {
                     const isCorrectOption = option.id === question.correctOptionId;
                     const isSelected = userAnswer === option.id;

                    return (
                        <div key={option.id} className={cn(
                          "flex items-center space-x-3 p-3 rounded-lg border transition-colors",
                          submitted && isCorrectOption && "border-green-500 bg-green-500/10",
                          submitted && isSelected && !isCorrectOption && "border-destructive bg-destructive/10",
                          !submitted && "border-border hover:bg-secondary/50",
                        )}>
                            <RadioGroupItem value={option.id} id={option.id} />
                            <Label htmlFor={option.id} className="flex-1 cursor-pointer text-base">{option.text}</Label>
                        </div>
                    )
                })}
                </RadioGroup>
              </CardContent>
              {submitted && (
                 <CardFooter>
                    <Alert variant="default" className="bg-secondary/50 border-secondary">
                        <HelpCircle className="h-4 w-4" />
                        <AlertTitle>Magyarázat</AlertTitle>
                        <AlertDescription>
                            {question.explanation}
                        </AlertDescription>
                    </Alert>
                 </CardFooter>
              )}
            </Card>
          );
        })}
      </div>

      {!submitted && (
        <div className="mt-8">
          <Button
            variant="accent"
            size="lg"
            onClick={handleSubmit}
            disabled={Object.keys(answers).length !== quiz.length}
          >
            Kvíz beküldése
          </Button>
        </div>
      )}
    </div>
  );
}
