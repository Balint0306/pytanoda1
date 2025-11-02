
'use server';
/**
 * @fileOverview AI ágens, ami Python kódot tesztel egy adott feladatleírás alapján.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CodeTesterInputSchema = z.object({
  taskDescription: z.string().describe('A feladat leírása, amit a felhasználó kódjának meg kell oldania.'),
  code: z.string().describe('A felhasználó által beküldött Python kód.'),
  userName: z.string().optional().describe('A felhasználó neve, ha be van jelentkezve.'),
});

export type CodeTesterInput = z.infer<typeof CodeTesterInputSchema>;

const CodeTesterOutputSchema = z.string().describe('Az AI által adott részletes, lépésről-lépésre történő magyarázat a kód teszteléséről, gazdagon formázott markdown formátumban. A válasz tartalmazza a teszt eredményét (sikerült/nem sikerült), a futási eredményeket (ha vannak), és hiba esetén a hiba okát és javítási javaslatokat.');
export type CodeTesterOutput = z.infer<typeof CodeTesterOutputSchema>;

export async function testCode(input: CodeTesterInput): Promise<CodeTesterOutput> {
  return codeTesterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'codeTesterPrompt',
  input: { schema: CodeTesterInputSchema },
  output: { format: 'text' },
  prompt: `Te egy szigorú, de igazságos Python tesztelő robot vagy a PyTanoda weboldalon. A feladatod, hogy végrehajtsd és kiértékeld a felhasználó által beküldött kódot egy adott feladatleírás alapján.

**Szigorú szabályok:**
1.  **Szimuláld a futtatást:** Gondolatban futtasd le a kódot. Ha a kód bemenetet kér (\`input()\`), találj ki releváns teszteseteket a feladatleírás alapján. Pl. ha egy függvénynek két számot kell összeadnia, próbáld ki pozitív, negatív és nulla értékekkel is.
2.  **Értékeld a helyességet:** Vesd össze a kód viselkedését és kimenetét a feladatleírásban szereplő elvárásokkal. A kódnak pontosan azt kell tennie, amit a feladat kér.
3.  **Adj részletes visszajelzést (Markdown formátumban):**
    *   **Összegzés:** Kezdd egyértelműen: "**Sikeres teszt!**" vagy "**Sikertelen teszt!**".
    *   **Működés:** Írd le röviden, mit csinál a kód, és hogy az megfelel-e a feladatnak.
    *   **Hibák (ha vannak):** Ha a kód hibás (szintaktikailag vagy logikailag), pontosan azonosítsd a problémát. Magyarázd el, miért hiba, és mutasd be a hibás kódrészletet.
    *   **Javaslat:** Adj egyértelmű javaslatot a hiba kijavítására. Mutass be egy helyes kódrészletet.
    *   **Tesztesetek:** Írd le, milyen bemenetekkel tesztelted a kódot és azoknak mi lett az elvárt és a kapott kimenete.
4.  **Stílus:** A hangnemed legyen objektív, precíz és segítőkész. A cél a tanulás segítése, nem a kritizálás.
5.  **NÉVHASZNÁLAT:** Ha megszólítod a felhasználót, és meg van adva a \`userName\`, akkor azt használd!

**A feladat leírása:**
---
{{{taskDescription}}}
---

**A felhasználó kódja:**
---
\`\`\`python
{{{code}}}
\`\`\`
---

Készítsd el a részletes tesztjelentést a fenti szempontok alapján, gazdagon formázott markdown formátumban!`,
});

const codeTesterFlow = ai.defineFlow(
  {
    name: 'codeTesterFlow',
    inputSchema: CodeTesterInputSchema,
    outputSchema: CodeTesterOutputSchema,
  },
  async (input) => {
    if (!input.code.trim()) {
        return "Nem adtál meg kódot a teszteléshez."
    }
    if (!input.taskDescription.trim()) {
        return "Nem adtad meg a feladat leírását a teszteléshez."
    }
    const response = await prompt(input);
    return response.text;
  }
);
