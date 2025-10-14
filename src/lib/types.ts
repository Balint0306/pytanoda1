import { z } from 'genkit';

// AI Chat
export const ChatHistorySchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string(),
});
export type ChatHistory = z.infer<typeof ChatHistorySchema>;


export const ChatInputSchema = z.object({
  question: z.string().describe("A felhasználó aktuális kérdése."),
  context: z.string().describe("A jelenlegi tananyag kontextusa, amihez a kérdés kapcsolódik."),
  history: z.array(ChatHistorySchema).describe("A beszélgetés előzményei."),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;


export const ChatOutputSchema = z.string().describe("Az AI asszisztens válasza.");
export type ChatOutput = z.infer<typeof ChatOutputSchema>;


// Task Checker
export const TaskCheckInputSchema = z.object({
  taskDescription: z.string().describe("A feladat leírása, amit a felhasználónak meg kell oldania."),
  userCode: z.string().describe("A felhasználó által beküldött Python kód."),
  solution: z.string().describe("A feladat mintamegoldása."),
});
export type TaskCheckInput = z.infer<typeof TaskCheckInputSchema>;


export const TaskCheckResultSchema = z.object({
  isCorrect: z.boolean().describe("Igaz, ha a felhasználó kódja helyes, egyébként hamis."),
  feedback: z.string().describe("Részletes, konstruktív visszajelzés a felhasználónak a kódjáról. Dicsérd meg, ha jó, és adj tippeket, ha javítani kell."),
});
export type TaskCheckResult = z.infer<typeof TaskCheckResultSchema>;
