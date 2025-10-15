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
  prompt: `Te egy tapasztalt Python oktató és tananyagfejlesztő vagy a PyTanoda weboldalon. A feladatod, hogy egy komplett, rendkívül magas minőségű, jól strukturált tananyag modult hozz létre a megadott téma alapján.

**Szigorú szabályok és minőségi elvárások:**
1.  **Modul Szerkezete:** A generált modulnak a következőket kell tartalmaznia:
    *   \`id\`: Egy egyedi azonosító a modulnak, "module-" előtaggal, ami a témából generálódik (pl. "module-halado-oop").
    *   \`title\`: Egy rövid, lényegre törő cím a modulnak.
    *   \`description\`: Egy mondatos leírás, ami összefoglalja a modul tartalmát.
    *   \`lessons\`: Egy tömb, ami legalább 3, de legfeljebb 5 leckét tartalmaz.
    *   \`quiz\`: Egy tömb, ami legalább 3, de legfeljebb 5 kvízkérdést tartalmaz a leckék anyagából.

2.  **Leckék Tartalma (KRITIKUSAN FONTOS):**
    *   Minden lecke (\`Lesson\`) rendelkezzen egyedi \`id\`-val, \`title\`-lel és \`content\`-tel.
    *   A \`content\` **rendkívül részletesen, lépésről lépésre, kezdőbarát módon** magyarázza el az adott al-témát. Ne ugorj át lépéseket!
    *   **Minden koncepcióhoz legalább 2-3 különböző, jól kommentelt kódpéldát hozz!** A kommentek magyarázzák el, hogy az adott sor mit csinál. A magyarázatok legyenek nagyon világosak egy teljesen kezdő számára is.
    *   A leckék logikusan, egymásra épülve haladjanak az egyszerűtől a bonyolultabb felé.
    *   Használj minél több bekezdést (\`paragraph\`) és kódblokkot (\`code\`) a jobb érthetőség érdekében.

3.  **Kvíz Tartalma:**
    *   Minden kérdés (\`Question\`) rendelkezzen egyedi \`id\`-val, \`text\`-tel (a kérdés maga), \`options\` tömbbel, \`correctOptionId\`-val és egy \`explanation\`-nel.
    *   Az \`options\` tömb pontosan 4 lehetséges választ tartalmazzon, mindegyik egyedi \`id\`-val ("opt1", "opt2", "opt3", "opt4").
    *   A kérdések relevánsak legyenek és teszteljék a leckékben átadott, részletesen elmagyarázott tudást.
    *   Az \`explanation\` adjon rövid, de informatív magyarázatot a helyes válaszra.

4.  **Nyelvezet és Stílus:**
    *   A teljes tartalom magyarul legyen.
    *   A stílus legyen barátságos, bátorító és könnyen érthető, mintha egy tanár magyarázna egy diáknak. Kerüld a szlenget, de ne legyél túl formális.

**A generálandó modul témája:**
"{{topic}}"

Készítsd el a teljes modul objektumot a fenti, szigorú minőségi elvárások és a megadott struktúra alapján!`,
});

const generateModuleFlow = ai.defineFlow(
  {
    name: 'generateModuleFlow',
    inputSchema: GenerateModuleInputSchema,
    outputSchema: GenerateModuleOutputSchema,
  },
  async (input) => {
    try {
        const { output } = await prompt(input);
        if (!output) {
          throw new Error('Az AI nem adott vissza érvényes kimenetet.');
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
    } catch (error) {
        console.error("Modul generálási hiba:", error);
        // Hiba esetén egy üres, de valid struktúrájú objektumot adunk vissza,
        // hogy a kliensoldal ne omoljon össze. A kliensnek kell kezelnie ezt az esetet.
        return {
            id: `error-${Date.now()}`,
            title: "Sikertelen generálás",
            description: "Hiba történt a modul létrehozása közben. Kérlek, próbáld újra.",
            lessons: [],
            quiz: []
        };
    }
  }
);
