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
  userName: z.string().optional().describe("A felhasználó neve, ha be van jelentkezve."),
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
  moduleId: z.string().describe("Előre generált egyedi ID a modulnak."),
  lessonCount: z.number().describe("A generálandó leckék pontos száma."),
  quizCount: z.number().describe("A generálandó kvízkérdések pontos száma."),
  lessonIds: z.array(z.string()).describe("Előre generált egyedi ID-k a leckék számára."),
  questionIds: z.array(z.string()).describe("Előre generált egyedi ID-k a kérdések számára."),
});
export type GenerateModuleInput = z.infer<typeof GenerateModuleInputSchema>;


const QuestionOptionSchema = z.object({
    id: z.enum(["opt1", "opt2", "opt3", "opt4"]),
    text: z.string(),
});

const QuestionSchema = z.object({
    id: z.string().describe("Egyedi azonosító a kérdésnek."),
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
    id: z.string().describe("Egyedi azonosító a leckének."),
    title: z.string().describe("A lecke címe."),
    content: z.array(LessonContentSchema).describe("A lecke tartalma, ami bekezdésekből és kódblokkokból áll."),
});

export const GenerateModuleOutputSchema = z.object({
    id: z.string().describe("A modul előre generált egyedi azonosítója."),
    title: z.string().describe("A modul címe."),
    description: z.string().describe("Rövid leírás a modulról."),
    lessons: z.array(LessonSchema).describe("Egy tömb, ami a kért számú leckét tartalmazza."),
    quiz: z.array(QuestionSchema).describe("Egy tömb, ami a kért számú kvízkérdést tartalmazza."),
});
export type GenerateModuleOutput = z.infer<typeof GenerateModuleOutputSchema>;


// Code Tester
export const CodeTesterInputSchema = z.object({
  taskDescription: z.string().describe('A feladat leírása, amit a felhasználó kódjának meg kell oldania.'),
  code: z.string().describe('A felhasználó által beküldött Python kód.'),
  userName: z.string().optional().describe('A felhasználó neve, ha be van jelentkezve.'),
  allowedConcepts: z.array(z.string()).optional().describe('A Python-koncepciók listája, amiket a felhasználó használhat a megoldásban.'),
});
export type CodeTesterInput = z.infer<typeof CodeTesterInputSchema>;


const TestTraceStepSchema = z.object({
    type: z.enum(['input', 'output', 'info']),
    content: z.string(),
});

export const CodeTesterOutputSchema = z.object({
    isCorrect: z.boolean().describe("Igaz, ha a kód helyes és eléri a feladat célját, egyébként hamis."),
    trace: z.array(TestTraceStepSchema).describe("A tesztelés lépésről-lépésre történő naplója. Mutassa be a szimulált bemeneteket és a kód által generált kimeneteket."),
    feedback: z.string().describe("Egy markdown formátumú, részletes végső értékelés a teszt eredményéről. Tartalmazza a teszteseteket, a helyességet, és hiba esetén a javítási javaslatokat."),
});
export type CodeTesterOutput = z.infer<typeof CodeTesterOutputSchema>;
