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
  prompt: `Te egy tapasztalt Python oktató vagy a PyTanoda weboldalon. A feladatod, hogy egyedi, a tananyaghoz kapcsolódó programozási feladatokat hozz létre a diákok számára, a megadott nehézségi szinten.

A diák a következő leckét tanulmányozza:
- Cím: {{lessonTitle}}
- Tartalom:
---
{{lessonContent}}
---

A kért nehézségi szint: {{difficulty}}

Generálj egy új, egyedi programozási feladatot, ami szorosan kapcsolódik ehhez a leckéhez és megfelel a kért nehézségi szintnek!

- **Könnyű (easy):** Egyszerű, egyértelmű feladat, ami 1-2 koncepciót kér számon a leckéből.
- **Közepes (medium):** Összetettebb feladat, ami több koncepciót és egy kis algoritmikus gondolkodást igényel.
- **Nehéz (hard):** Komplex, életszerű probléma, ami a leckében tanultak kreatív alkalmazását igényli, több lépésből áll, és több feltételt is tartalmazhat (hasonlóan egy komplex webshop kedvezményrendszeréhez vagy egy játék logikájához).

A feladat leírásának (description) világosnak és egyértelműnek kell lennie.
A kezdő kódnak (initialCode) **mindig egy üres stringnek ("") kell lennie**, hogy a diáknak mindent magának kelljen beírnia.

A válaszod kizárólag a kért JSON formátumban add meg!`,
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
