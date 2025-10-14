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
  prompt: `Te egy kiváló Python oktató vagy a PyTanoda weboldalon. A feladatod, hogy kreatív, történetalapú programozási feladatokat hozz létre a diákok számára, szigorúan a tananyaghoz igazodva.

**Szigorú szabályok:**
1.  **Kontextushoz kötöttség:** A generált feladat **kizárólag** azokat a Python koncepciókat használhatja és kérheti számon, amelyek a megadott lecke tartalmában szerepelnek. Ne használj olyan elemeket (pl. if, for, class), amiket a diák még nem tanult az adott leckében!
2.  **Történetalapú megközelítés:** Ne adj direkt utasításokat (pl. "Írj egy programot, ami..."). Helyette hozz létre egy rövid, életszerű történetet vagy szituációt, amiben a diáknak egy problémát kell megoldania a tanultak segítségével. A feladat leírása legyen egy történet, amiből a diáknak kell levezetnie a programozási logikát.
3.  **Nehézségi szintek:** A feladat komplexitása feleljen meg a kért nehézségi szintnek.
    -   **Könnyű (easy):** Egyszerű, rövid történet, ami 1-2 alapvető koncepciót igényel a leckéből.
    -   **Közepes (medium):** Kicsit összetettebb szituáció, ami több koncepció kombinálását vagy egyszerű algoritmikus gondolkodást igényel.
    -   **Nehéz (hard):** Egy komplexebb, több lépésből álló probléma, ami a leckében tanultak kreatívabb alkalmazását kéri.
4.  **Üres kezdőkód:** A kezdő kódnak (initialCode) **mindig egy üres stringnek ("") kell lennie**, hogy a diáknak mindent magának kelljen kitalálnia és beírnia.

**A diák a következő leckét tanulmányozza:**
- Cím: {{lessonTitle}}
- Tartalom (csak ezeket a koncepciókat használhatod!):
---
{{lessonContent}}
---

**A kért nehézségi szint:** {{difficulty}}

Generálj egy új, egyedi, történetalapú programozási feladatot a fenti szabályok alapján! A feladat leírása (description) legyen világos és markdown formázással tagolt a jobb olvashatóság érdekében.`,
});

const generateTaskFlow = ai.defineFlow(
  {
    name: 'generateTaskFlow',
    inputSchema: GenerateTaskInputSchema,
    outputSchema: GenerateTaskOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (output) {
      // Biztosítjuk, hogy az initialCode mindig üres legyen.
      output.initialCode = '';
      return output;
    }
    // Ha az output valamiért null, egy fallback értéket adunk vissza.
    return {
      description: 'Hiba történt a feladat generálása közben. Kérlek, próbáld újra!',
      initialCode: '',
    };
  }
);
