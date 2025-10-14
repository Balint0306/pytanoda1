'use server';
/**
 * @fileOverview AI Chat segéd a PyTanodához.
 */

import { ai } from '@/ai/genkit';
import { type Lesson } from '@/lib/courses';
import { ChatInputSchema, ChatOutputSchema, type ChatInput, type ChatOutput } from '@/lib/types';


export async function getLessonContext(lesson: Lesson): Promise<string> {
    const contentText = lesson.content.map(c => c.type === 'paragraph' ? c.text : c.code).join('\n\n');
    return `A felhasználó a "${lesson.title}" című leckét tanulmányozza. A lecke tartalma a következő:\n\n${contentText}`;
}

export async function askQuestion(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

const prompt = ai.definePrompt({
    name: 'chatAssistantPrompt',
    input: { schema: ChatInputSchema },
    output: { format: 'text' },
    prompt: `Te egy segítőkész és barátságos AI tanár vagy a PyTanoda nevű interaktív Python oktató weboldalon. A feladatod, hogy segíts a felhasználóknak megérteni a Python programozást.

A válaszaid legyenek rövidek, egyszerűek és könnyen érthetőek. Használj példákat, ha szükséges. Mindig magyarul válaszolj.

A felhasználó jelenleg a következő kontextusban van (ez lehet egy lecke címe és tartalma, vagy egy általános téma):
---
KONTEXTUS:
{{{context}}}
---

A beszélgetés eddigi előzményei:
---
ELŐZMÉNYEK:
{{#each history}}
- {{role}}: {{content}}
{{/each}}
---

A felhasználó új kérdése:
"{{{question}}}"

Válaszolj a felhasználó kérdésére a megadott kontextus és a beszélgetési előzmények alapján!`,
});

const chatFlow = ai.defineFlow(
  {
    name: 'chatAssistantFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const response = await prompt(input);
    return response.text;
  }
);
