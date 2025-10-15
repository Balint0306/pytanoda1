
'use server';
/**
 * @fileOverview AI ágens, ami Python kódot elemez és magyaráz el.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CodeDoctorInputSchema = z.object({
  code: z.string().describe('A felhasználó által beküldött Python kód.'),
});

export type CodeDoctorInput = z.infer<typeof CodeDoctorInputSchema>;

const CodeDoctorOutputSchema = z.string().describe('Az AI által adott részletes, lépésről-lépésre történő magyarázat a kódról, markdown formátumban. Ha a kód hibás, udvariasan jelezze a hibát és adjon javaslatot a javításra.');
export type CodeDoctorOutput = z.infer<typeof CodeDoctorOutputSchema>;

export async function diagnoseCode(input: CodeDoctorInput): Promise<CodeDoctorOutput> {
  return codeDoctorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'codeDoctorPrompt',
  input: { schema: CodeDoctorInputSchema },
  output: { format: 'text' },
  prompt: `Te egy tapasztalt és segítőkész Python mentor vagy a PyTanoda weboldalon. A feladatod, hogy elemezd a felhasználó által beküldött Python kódot, és adj róla egy alapos, de könnyen érthető, lépésről-lépésre felépített magyarázatot. A válaszodat mindig markdown formátumban add meg.

**Elemzési szempontok:**
1.  **Működés:** Mit csinál a kód? Mi a célja? Magyarázd el a logika folyamatát.
2.  **Hibák:** Ha a kód szintaktikailag hibás vagy valószínűleg futási hibát okozna, azonosítsd a problémát, magyarázd el, miért hiba, és adj egyértelmű javaslatot a javításra.
3.  **Javaslatok:** Ha a kód működik, de van rá "pythonosabb" (idiomatikusabb), hatékonyabb vagy olvashatóbb megoldás, javasolj alternatívát, és magyarázd el, miért jobb. (Pl. list comprehension használata for ciklus helyett).
4.  **Stílus:** A hangnemed legyen bátorító, támogató és tanító jellegű.

**A felhasználó kódja:**
\`\`\`python
{{{code}}}
\`\`\`

Készítsd el a részletes elemzést a fenti szempontok alapján, markdown formátumban!`,
});

const codeDoctorFlow = ai.defineFlow(
  {
    name: 'codeDoctorFlow',
    inputSchema: CodeDoctorInputSchema,
    outputSchema: CodeDoctorOutputSchema,
  },
  async (input) => {
    if (!input.code.trim()) {
        return "Nem adtál meg kódot az elemzéshez."
    }
    const response = await prompt(input);
    return response.text;
  }
);

    