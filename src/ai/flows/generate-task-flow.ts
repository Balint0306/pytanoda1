'use server';
/**
 * @fileOverview AI ágens, ami programozási feladatokat generál egy adott leckéhez.
 */

import { ai } from '@/ai/genkit';
import { GenerateTaskInputSchema, GenerateTaskOutputSchema, type GenerateTaskInput, type GenerateTaskOutput } from '@/lib/types';


export async function generateTask(input: GenerateTaskInput): Promise<GenerateTaskOutput> {
  return generateTaskFlow(input);
}


const prompt = ai.definePrompt({
  name: 'generateTaskPrompt',
  input: { schema: GenerateTaskInputSchema },
  output: { schema: GenerateTaskOutputSchema },
  prompt: `Te egy tapasztalt Python oktató vagy a PyTanoda weboldalon. A feladatod, hogy egyedi, a tananyaghoz kapcsolódó programozási feladatokat hozz létre a diákok számára.

A diák a következő leckét tanulmányozza:
- Cím: {{lessonTitle}}
- Tartalom:
---
{{lessonContent}}
---

Generálj egy új, egyedi programozási feladatot, ami szorosan kapcsolódik ehhez a leckéhez!

A feladatnak a következő részekből kell állnia:
1.  **description**: Egy rövid, világos leírás arról, hogy mit kell a diáknak csinálnia. Legyen motiváló és egyértelmű.
2.  **initialCode**: Egy Python kódrészlet, amivel a diák elkezdheti a munkát. Ez lehet egy komment, ami útmutatást ad, vagy egy részleges kód, amit ki kell egészítenie.

Fontos szempontok:
- A feladat ne legyen túl egyszerű, de ne is legyen túlságosan bonyolult. Igazodjon a lecke szintjéhez.
- A feladat legyen releváns és gyakorlatias, segítse a tanultak elmélyítését.
- A válaszod kizárólag a kért JSON formátumban add meg!`,
});

const generateTaskFlow = ai.defineFlow(
  {
    name: 'generateTaskFlow',
    inputSchema: GenerateTaskInputSchema,
    outputSchema: GenerateTaskOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
