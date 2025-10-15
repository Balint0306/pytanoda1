
'use server';
/**
 * @fileOverview AI ágens, ami egy teljes tananyag modult generál leckékkel és kvízzel.
 */

import { ai } from '@/ai/genkit';
import { GenerateModuleInputSchema, GenerateModuleOutputSchema, type GenerateModuleInput, type GenerateModuleOutput } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export async function generateModule(input: { topic: string, lessonCount: number }): Promise<GenerateModuleOutput> {
    const moduleId = `module-${uuidv4()}`;
    const lessonCount = input.lessonCount;
    // A kvízkérdések száma igazodjon a leckék számához
    const quizCount = input.lessonCount;

    const lessonIds = Array.from({ length: lessonCount }, () => `${moduleId}-lesson-${uuidv4()}`);
    const questionIds = Array.from({ length: quizCount }, () => `${moduleId}-quiz-question-${uuidv4()}`);
    
    const augmentedInput: GenerateModuleInput = {
      topic: input.topic,
      moduleId,
      lessonCount,
      quizCount,
      lessonIds,
      questionIds
    };
  
  return generateModuleFlow(augmentedInput);
}

const prompt = ai.definePrompt({
  name: 'generateModulePrompt',
  input: { schema: GenerateModuleInputSchema },
  output: { schema: GenerateModuleOutputSchema },
  prompt: `Te egy tapasztalt Python oktató és tananyagfejlesztő vagy a PyTanoda weboldalon. A feladatod, hogy egy komplett, rendkívül magas minőségű, gazdagon formázott és jól strukturált tananyag modult hozz létre a megadott téma alapján.

**Szigorú szabályok és minőségi elvárások:**
1.  **Struktúra használata:** Szigorúan tartsd be a megadott JSON struktúrát, és használd fel a megadott egyedi azonosítókat (id-kat), amiket az inputban kapsz. Ne generálj saját id-kat!
    *   \`id\`: {{moduleId}}
    *   \`title\`: Egy rövid, lényegre törő cím a modulnak.
    *   \`description\`: Egy mondatos leírás, ami összefoglalja a modul tartalmát.
    *   \`lessons\`: Egy tömb, ami PONTOSAN {{lessonCount}} leckét tartalmaz. Minden leckének használnia kell a megadott \`lessonIds\` egyikét.
    *   \`quiz\`: Egy tömb, ami PONTOSAN {{quizCount}} kvízkérdést tartalmaz a leckék anyagából. Minden kérdésnek használnia kell a megadott \`questionIds\` egyikét.

2.  **Leckék Tartalma (KRITIKUSAN FONTOS):**
    *   Minden lecke (\`Lesson\`) rendelkezzen egyedi \`id\`-val a megadott \`lessonIds\` listából, \`title\`-lel és \`content\`-tel.
    *   A \`content\` **rendkívül részletesen, lépésről lépésre, kezdőbarát módon** magyarázza el az adott al-témát. Ne ugorj át lépéseket!
    *   A szöveges részek legyenek gazdagon formázottak: használj **vastagítást** a kulcsszavakhoz, *dőlt betűt* a kiemeléshez, és listákat (pl. \`* Első pont\`) a tagoláshoz. Használj beágyazott listákat is, ha szükséges.
    *   **Minden koncepcióhoz legalább 2-3 különböző, jól kommentelt kódpéldát hozz!** A kommentek magyarázzák el, hogy az adott sor mit csinál. A magyarázatok legyenek nagyon világosak egy teljesen kezdő számára is.
    *   A leckék logikusan, egymásra épülve haladjanak az egyszerűtől a bonyolultabb felé.
    *   Használj minél több bekezdést (\`paragraph\`) és kódblokkot (\`code\`) a jobb érthetőség érdekében.

3.  **Kvíz Tartalma:**
    *   Minden kérdés (\`Question\`) rendelkezzen egyedi \`id\`-val a megadott \`questionIds\` listából, \`text\`-tel, \`options\` tömbbel, \`correctOptionId\`-val és egy \`explanation\`-nel.
    *   A kérdés szövege és a magyarázat is legyen formázott, ha szükséges.
    *   Az \`options\` tömb pontosan 4 lehetséges választ tartalmazzon, mindegyik egyedi \`id\`-val ("opt1", "opt2", "opt3", "opt4").
    *   A kérdések relevánsak legyenek és teszteljék a leckékben átadott, részletesen elmagyarázott tudást.
    *   Az \`explanation\` adjon rövid, de informatív magyarázatot a helyes válaszra.

4.  **Nyelvezet és Stílus:**
    *   A teljes tartalom magyarul legyen.
    *   A stílus legyen barátságos, bátorító és könnyen érthető, mintha egy tanár magyarázna egy diáknak. Kerüld a szlenget, de ne legyél túl formális.
    *   Ha példákban neveket kell használni, a fiú név mindig **Bálint**, a lány név mindig **Laura** legyen.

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
        return output;
    } catch (error) {
        console.error("Hiba a modul generálása során:", error);
        // Return a valid, but empty/error structure to prevent client-side crashes
        return {
            id: input.moduleId || `error-${Date.now()}`,
            title: "Sikertelen generálás",
            description: "Hiba történt a modul létrehozása közben. Kérlek, próbáld újra.",
            lessons: [],
            quiz: []
        };
    }
  }
);
