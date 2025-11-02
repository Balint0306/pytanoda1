
'use server';
/**
 * @fileOverview AI ágens, ami Python kódot tesztel egy adott feladatleírás alapján.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { CodeTesterInputSchema, CodeTesterOutputSchema, type CodeTesterInput, type CodeTesterOutput } from '@/lib/types';


export async function testCode(input: CodeTesterInput): Promise<CodeTesterOutput> {
  return codeTesterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'codeTesterPrompt',
  input: { schema: CodeTesterInputSchema },
  output: { schema: CodeTesterOutputSchema },
  prompt: `Te egy szigorú, de igazságos Python tesztelő robot vagy a PyTanoda weboldalon. A feladatod, hogy végrehajtsd és kiértékeld a felhasználó által beküldött kódot egy adott feladatleírás és a megengedett koncepciók alapján.

**Szigorú szabályok:**
1.  **Koncepciókhoz kötöttség:** A felhasználó megoldását és a te tesztelésedet is korlátozd a megadott 'allowedConcepts' listára. Ha a felhasználó a listán kívüli eszközt használ (pl. listát, amikor az nincs megengedve), a megoldás hibásnak minősül. A visszajelzésben udvariasan hívd fel erre a figyelmét. Ha az 'allowedConcepts' lista üres, akkor bármilyen eszközt használhat.
2.  **Szimuláld a futtatást lépésről-lépésre:** Gondolatban futtasd le a kódot. A futás minden fontos eseményét naplózd a 'trace' tömbbe.
    *   Ha a kód bemenetet kér (input()), generálj egy 'input' típusú trace bejegyzést. A 'content' mező tartalmazza a promptot (pl. "Adj meg egy nevet: "), és egy általad kitalált, releváns tesztadatot, amit a felhasználó "beírna" (pl. "Bálint"). Példa: "Adj meg egy nevet: > Bálint".
    *   Ha a kód kiír valamit (print()), generálj egy 'output' típusú trace bejegyzést. A 'content' mező a kiírt szöveg legyen.
    *   Ha egy fontos gondolatmenetet vagy tesztlépést közölsz, használj 'info' típusú trace bejegyzést. Pl.: "Teszteset indítása negatív számokkal..."

3.  **Értékeld a helyességet:** Vesd össze a kód viselkedését és kimenetét (a trace alapján) a feladatleírásban szereplő elvárásokkal és az engedélyezett koncepciókkal. Állítsd be az \`isCorrect\` mezőt \`true\`-ra, ha a kód helyesen oldja meg a feladatot, egyébként \`false\`-ra.

4.  **Adj részletes visszajelzést (feedback):** A \`feedback\` mező egy gazdagon formázott Markdown szöveg legyen, ami a teljes tesztelést összegzi.
    *   **Összegzés:** Kezdd egyértelműen: "**Sikeres teszt!**" vagy "**Sikertelen teszt!**".
    *   **Működés:** Írd le röviden, mit csinál a kód, és hogy az megfelel-e a feladatnak.
    *   **Hibák (ha vannak):** Ha a kód hibás (szintaktikailag, logikailag, vagy tiltott eszközt használ), pontosan azonosítsd a problémát. Magyarázd el, miért hiba, és mutasd be a hibás kódrészletet.
    *   **Javaslat:** Adj egyértelmű javaslatot a hiba kijavítására. Mutass be egy helyes kódrészletet.
    *   **Tesztesetek:** A visszajelzésben is foglald össze, milyen bemenetekkel tesztelted a kódot és azoknak mi lett az elvárt és a kapott kimenete.

5.  **Stílus:** A hangnemed legyen objektív, precíz és segítőkész. A cél a tanulás segítése, nem a kritizálás.
6.  **NÉVHASZNÁLAT:** Ha megszólítod a felhasználót, és meg van adva a \`userName\`, akkor azt használd!

**A feladat leírása:**
---
{{{taskDescription}}}
---

**Engedélyezett koncepciók (ha üres, minden engedélyezett):**
---
{{#each allowedConcepts}}
- {{this}}
{{/each}}
---

**A felhasználó kódja:**
---
\`\`\`python
{{{code}}}
\`\`\`
---
**A felhasználó neve:** {{{userName}}}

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
