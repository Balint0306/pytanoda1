'use server';
/**
 * @fileOverview AI ágens, ami egy teljes tananyag modult generál leckékkel és kvízzel.
 */

import { ai } from '@/ai/genkit';
import { GenerateModuleInputSchema, GenerateModuleOutputSchema, type GenerateModuleInput, type GenerateModuleOutput } from '@/lib/types';

export async function generateModule(input: GenerateModuleInput): Promise<GenerateModuleOutput> {
  return generateModuleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateModulePrompt',
  input: { schema: GenerateModuleInputSchema },
  output: { schema: GenerateModuleOutputSchema },
  prompt: `Te egy tapasztalt Python oktató és tananyagfejlesztő vagy a PyTanoda weboldalon. A feladatod, hogy egy komplett, jól strukturált tananyag modult hozz létre a megadott téma alapján.

**Szigorú szabályok:**
1.  **Modul Szerkezete:** A generált modulnak a következőket kell tartalmaznia:
    *   \`id\`: Egy egyedi azonosító a modulnak, "module-" előtaggal, ami a témából generálódik (pl. "module-halado-oop").
    *   \`title\`: Egy rövid, lényegre törő cím a modulnak.
    *   \`description\`: Egy mondatos leírás, ami összefoglalja a modul tartalmát.
    *   \`lessons\`: Egy tömb, ami legalább 3, de legfeljebb 5 leckét tartalmaz.
    *   \`quiz\`: Egy tömb, ami legalább 3, de legfeljebb 5 kvízkérdést tartalmaz a leckék anyagából.

2.  **Leckék Tartalma:**
    *   Minden lecke (\`Lesson\`) rendelkezzen egyedi \`id\`-val, \`title\`-lel és \`content\`-tel.
    *   A \`content\` részletesen magyarázza el az adott al-témát. Használj bekezdéseket (\`paragraph\`) és kódblokkokat (\`code\`) a jobb érthetőség érdekében.
    *   A kódpéldák legyenek relevánsak, jól kommenteltek és működőképesek. A magyarázatok legyenek világosak egy kezdő számára is.
    *   A leckék logikusan épüljenek egymásra.

3.  **Kvíz Tartalma:**
    *   Minden kérdés (\`Question\`) rendelkezzen egyedi \`id\`-val, \`text\`-tel (a kérdés maga), \`options\` tömbbel, \`correctOptionId\`-val és egy \`explanation\`-nel.
    *   Az \`options\` tömb pontosan 4 lehetséges választ tartalmazzon, mindegyik egyedi \`id\`-val ("opt1", "opt2", "opt3", "opt4").
    *   A kérdések relevánsak legyenek és teszteljék a leckékben átadott tudást.
    *   Az \`explanation\` adjon rövid, de informatív magyarázatot a helyes válaszra.

4.  **Nyelvezet és Stílus:**
    *   A teljes tartalom magyarul legyen.
    *   A stílus legyen barátságos, bátorító és könnyen érthető, mintha egy tanár magyarázna egy diáknak.

**A generálandó modul témája:**
"{{topic}}"

Készítsd el a teljes modul objektumot a fenti szabályok és struktúra alapján!`,
});

const generateModuleFlow = ai.defineFlow(
  {
    name: 'generateModuleFlow',
    inputSchema: GenerateModuleInputSchema,
    outputSchema: GenerateModuleOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('A modul generálása nem sikerült.');
    }
    // Biztosítjuk az egyedi ID-kat a generálás után is.
    const moduleId = `module-${input.topic.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
    output.id = moduleId;
    output.lessons.forEach((lesson, l_index) => {
        lesson.id = `${moduleId}-lesson-${l_index + 1}`;
    });
    output.quiz.forEach((question, q_index) => {
        question.id = `${moduleId}-quiz-${q_index + 1}`;
    });

    return output;
  }
);
