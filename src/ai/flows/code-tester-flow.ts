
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

const TestTraceStepSchema = z.object({
    type: z.enum(['input', 'output', 'info']),
    content: z.string(),
});

const CodeTesterOutputSchema = z.object({
    isCorrect: z.boolean().describe("Igaz, ha a kód helyes és eléri a feladat célját, egyébként hamis."),
    trace: z.array(TestTraceStepSchema).describe("A tesztelés lépésről-lépésre történő naplója. Mutassa be a szimulált bemeneteket és a kód által generált kimeneteket."),
    feedback: z.string().describe("Egy markdown formátumú, részletes végső értékelés a teszt eredményéről. Tartalmazza a teszteseteket, a helyességet, és hiba esetén a javítási javaslatokat."),
});

export type CodeTesterOutput = z.infer<typeof CodeTesterOutputSchema>;


export async function testCode(input: CodeTesterInput): Promise<CodeTesterOutput> {
  return codeTesterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'codeTesterPrompt',
  input: { schema: CodeTesterInputSchema },
  output: { schema: CodeTesterOutputSchema },
  prompt: `Te egy szigorú, de igazságos Python tesztelő robot vagy a PyTanoda weboldalon. A feladatod, hogy végrehajtsd és kiértékeld a felhasználó által beküldött kódot egy adott feladatleírás alapján.

**Szigorú szabályok:**
1.  **Szimuláld a futtatást lépésről-lépésre:** Gondolatban futtasd le a kódot. A futás minden fontos eseményét naplózd a 'trace' tömbbe.
    *   Ha a kód bemenetet kér (input()), generálj egy 'input' típusú trace bejegyzést. A 'content' mező tartalmazza a promptot (pl. "Adj meg egy nevet: "), és egy általad kitalált, releváns tesztadatot, amit a felhasználó "beírna" (pl. "Bálint"). Példa: "Adj meg egy nevet: > Bálint".
    *   Ha a kód kiír valamit (print()), generálj egy 'output' típusú trace bejegyzést. A 'content' mező a kiírt szöveg legyen.
    *   Ha egy fontos gondolatmenetet vagy tesztlépést közölsz, használj 'info' típusú trace bejegyzést. Pl.: "Teszteset indítása negatív számokkal..."

2.  **Értékeld a helyességet:** Vesd össze a kód viselkedését és kimenetét (a trace alapján) a feladatleírásban szereplő elvárásokkal. Állítsd be az \`isCorrect\` mezőt \`true\`-ra, ha a kód helyesen oldja meg a feladatot, egyébként \`false\`-ra.

3.  **Adj részletes visszajelzést (feedback):** A \`feedback\` mező egy gazdagon formázott Markdown szöveg legyen, ami a teljes tesztelést összegzi.
    *   **Összegzés:** Kezdd egyértelműen: "**Sikeres teszt!**" vagy "**Sikertelen teszt!**".
    *   **Működés:** Írd le röviden, mit csinál a kód, és hogy az megfelel-e a feladatnak.
    *   **Hibák (ha vannak):** Ha a kód hibás (szintaktikailag vagy logikailag), pontosan azonosítsd a problémát. Magyarázd el, miért hiba, és mutasd be a hibás kódrészletet.
    *   **Javaslat:** Adj egyértelmű javaslatot a hiba kijavítására. Mutass be egy helyes kódrészletet.
    *   **Tesztesetek:** A visszajelzésben is foglald össze, milyen bemenetekkel tesztelted a kódot és azoknak mi lett az elvárt és a kapott kimenete.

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

Készítsd el a teljes tesztjelentést a fenti JSON struktúra és szempontok alapján!`,
});

const codeTesterFlow = ai.defineFlow(
  {
    name: 'codeTesterFlow',
    inputSchema: CodeTesterInputSchema,
    outputSchema: CodeTesterOutputSchema,
  },
  async (input) => {
    if (!input.code.trim()) {
        return {
            isCorrect: false,
            trace: [{type: 'info', content: 'A teszt nem futtatható.'}],
            feedback: "Nem adtál meg kódot a teszteléshez."
        }
    }
    if (!input.taskDescription.trim()) {
        return {
            isCorrect: false,
            trace: [{type: 'info', content: 'A teszt nem futtatható.'}],
            feedback: "Nem adtad meg a feladat leírását a teszteléshez."
        }
    }
    const { output } = await prompt(input);
    if (!output) {
      throw new Error("A kódtesztelő AI nem adott vissza érvényes választ.");
    }
    return output;
  }
);
