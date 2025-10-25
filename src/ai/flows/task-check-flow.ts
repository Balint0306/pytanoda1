'use server';
/**
 * @fileOverview AI ágens a Python feladatok ellenőrzéséhez.
 */

import { ai } from '@/ai/genkit';
import { TaskCheckInputSchema, TaskCheckResultSchema, type TaskCheckInput, type TaskCheckResult } from '@/lib/types';


export async function checkTask(input: TaskCheckInput): Promise<TaskCheckResult> {
  return taskCheckFlow(input);
}


const prompt = ai.definePrompt({
  name: 'taskCheckPrompt',
  input: { schema: TaskCheckInputSchema },
  output: { schema: TaskCheckResultSchema },
  prompt: `Te egy Python tanár vagy a PyTanoda weboldalon. A feladatod, hogy ellenőrizd a diákok által beküldött kódmegoldásokat.

A feladat leírása:
---
{{taskDescription}}
---

A diák megoldása:
---
\`\`\`python
{{userCode}}
\`\`\`
---

Elemezd a diák megoldását! 

1.  Határozd meg, hogy a kód helyesen oldja-e meg a feladatot funkcionálisan. A megoldásnak nem kell szó szerint tökéletesnek lennie, de a feladat célját el kell érnie.
2.  Adj rövid, de informatív visszajelzést magyarul!
    - Ha a megoldás helyes, dicsérd meg a diákot! Ha meg van adva a felhasználónév (userName), azt használd (pl. "Szép munka, {{userName}}!", "Tökéletes megoldás, {{userName}}!"), ha nincs, használj általános dicséretet.
    - Ha a megoldás hibás vagy hiányos, udvariasan jelezd a problémát, és adj egy tippet, ami a helyes irányba tereli, de ne add meg a teljes megoldást. (pl. "Majdnem jó! Nézd meg, hogyan lehet egy változó értékét kiíratni.", "Jó az irány, de a ciklusnak nem a megfelelő tartományban kell futnia.").
    - A visszajelzés legyen bátorító. Használj markdown formázást (pl. vastagítás), ha kiemelsz valamit.

Állítsd be az 'isCorrect' mezőt 'true'-ra, ha a megoldás helyes, és 'false'-ra, ha nem. A 'feedback' mezőbe írd a szöveges értékelést.`,
});

const taskCheckFlow = ai.defineFlow(
  {
    name: 'taskCheckFlow',
    inputSchema: TaskCheckInputSchema,
    outputSchema: TaskCheckResultSchema,
  },
  async (input) => {
    // Ha a felhasználó nem írt semmit, az nem lehet jó.
    if (!input.userCode || input.userCode.trim() === '' || input.userCode.trim() === '# Írd ide a kódot') {
        return {
            isCorrect: false,
            feedback: "Úgy tűnik, még nem írtál be megoldást. Próbálkozz bátran!"
        }
    }

    const { output } = await prompt(input);
    if (!output) {
      throw new Error("A feladat ellenőrzése során nem sikerült érvényes választ kapni az AI-tól.");
    }
    return output;
  }
);
