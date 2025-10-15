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
});
export type TaskCheckInput = z.infer<typeof TaskCheckInputSchema>;


export const TaskCheckResultSchema = z.object({
  isCorrect: z.boolean().describe("Igaz, ha a felhasználó kódja helyes, egyébként hamis."),
  feedback: z.string().describe("Részletes, konstruktív visszajelzés a felhasználónak a kódjáról. Dicsérd meg, ha jó, és adj tippeket, ha javítani kell."),
});
export type TaskCheckResult = z.infer<typeof TaskCheckResultSchema>;

// Task Generator
export const DifficultySchema = z.enum(['easy', 'medium', 'hard']);
export type Difficulty = z.infer<typeof DifficultySchema>;


export const GenerateTaskInputSchema = z.object({
    lessonTitle: z.string().describe("A lecke címe, amihez a feladatot generálni kell."),
    lessonContent: z.string().describe("A lecke teljes tartalma markdown formátumban."),
    difficulty: DifficultySchema.describe("A generálandó feladat nehézségi szintje (könnyű, közepes, nehéz)."),
});
export type GenerateTaskInput = z.infer<typeof GenerateTaskInputSchema>;

export const GenerateTaskOutputSchema = z.object({
    description: z.string().describe("Az új, generált feladat leírása markdown formátumban. Legyen világos, történetalapú és a leckéhez kapcsolódó. A nehézségnek megfelelő komplexitású legyen."),
    initialCode: z.string().describe("A kezdő kód, ami mindig egy üres string ('') kell, hogy legyen."),
});
export type GenerateTaskOutput = z.infer<typeof GenerateTaskOutputSchema>;


// Module Generator
export const GenerateModuleInputSchema = z.object({
  topic: z.string().describe("A téma, amiről a modult generálni kell."),
  moduleId: z.string(),
  lessonCount: z.number(),
  quizCount: z.number(),
  lessonIds: z.array(z.string()),
  questionIds: z.array(z.string()),
});
export type GenerateModuleInput = z.infer<typeof GenerateModuleInputSchema>;


const QuestionOptionSchema = z.object({
    id: z.enum(["opt1", "opt2", "opt3", "opt4"]),
    text: z.string(),
});

const QuestionSchema = z.object({
    id: z.string().describe("Egyedi azonosító a kérdésnek, pl. 'q-1-1'"),
    title: z.string().optional().describe("A kérdés rövid címe vagy témája."),
    text: z.string().describe("A kérdés szövege."),
    options: z.array(QuestionOptionSchema).length(4).describe("Pontosan 4 válaszlehetőség."),
    correctOptionId: z.enum(["opt1", "opt2", "opt3", "opt4"]).describe("A helyes válaszlehetőség 'id'-ja."),
    explanation: z.string().describe("Rövid magyarázat a helyes válaszhoz."),
});

const LessonContentSchema = z.union([
    z.object({ type: z.enum(["paragraph"]), text: z.string() }),
    z.object({ type: z.enum(["code"]), code: z.string() }),
]);

const LessonSchema = z.object({
    id: z.string().describe("Egyedi azonosító a leckének, pl. 'lesson-1-1'"),
    title: z.string().describe("A lecke címe."),
    content: z.array(LessonContentSchema).describe("A lecke tartalma, ami bekezdésekből és kódblokkokból áll."),
});

export const GenerateModuleOutputSchema = z.object({
    id: z.string().describe("A modul előre generált egyedi azonosítója."),
    title: z.string().describe("A modul címe."),
    description: z.string().describe("Rövid leírás a modulról."),
    lessons: z.array(LessonSchema).min(3).max(5).describe("Egy tömb, ami 3-5 leckét tartalmaz."),
    quiz: z.array(QuestionSchema).min(3).max(5).describe("Egy tömb, ami 3-5 kvízkérdést tartalmaz."),
});
export type GenerateModuleOutput = z.infer<typeof GenerateModuleOutputSchema>;
