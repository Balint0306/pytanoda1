export type Question = {
  id: string;
  title?: string;
  text: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: string;
};

export type Lesson = {
  id: string;
  title: string;
  content: ({ type: "paragraph"; text: string } | { type: "code"; code: string })[];
};

export type Module = {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  quiz: Question[];
};

export type Course = Module[];

export const pythonCourse: Course = [
  {
    id: "module-1",
    title: "Bevezetés a Pythonba",
    description: "Kezdd az utazásodat a Python alapjaival.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "Mi az a Python?",
        content: [
          {
            type: "paragraph",
            text: "A Python egy magas szintű, interpretált, általános célú programozási nyelv. Tervezési filozófiája a kód olvashatóságát hangsúlyozza a jelentős behúzások használatával. Dinamikusan tipizált és szemétgyűjtővel rendelkezik.",
          },
          {
            type: "paragraph",
            text: "Több programozási paradigmát is támogat, beleértve a strukturált (különösen a procedurális), objektum-orientált és funkcionális programozást. Nézzük meg a klasszikus 'Helló, Világ!' példát.",
          },
          {
            type: "code",
            code: 'print("Helló, Világ!")',
          },
        ],
      },
      {
        id: "lesson-1-2",
        title: "Változók és adattípusok",
        content: [
          {
            type: "paragraph",
            text: "A Pythonban a változók akkor jönnek létre, amikor értéket adsz nekik. Nem kell őket explicit módon deklarálni. A Pythonnak számos standard adattípusa van.",
          },
          {
            type: "paragraph",
            text: "A gyakori adattípusok közé tartoznak az egészek (int), a lebegőpontos számok (float), a szövegek (str) és a logikai értékek (bool).",
          },
          {
            type: "code",
            code: `# Egész típusú változó
x = 5

# Lebegőpontos típusú változó
y = 2.5

# Szöveg típusú változó
udvozles = "Szia, PyTanoda"

# Logikai típusú változó
tanulok = True`,
          },
        ],
      },
    ],
    quiz: [
      {
        id: "q-1-1",
        text: "Melyik függvényt használjuk a kimenet megjelenítésére Pythonban?",
        options: [
          { id: "opt1", text: "display()" },
          { id: "opt2", text: "print()" },
          { id: "opt3", text: "output()" },
          { id: "opt4", text: "show()" },
        ],
        correctOptionId: "opt2",
        explanation: "A `print()` függvény a standard módja a szöveg vagy változók értékének kiíratására a konzolra Pythonban."
      },
      {
        id: "q-1-2",
        text: "Melyik NEM standard adattípus a Pythonban?",
        options: [
          { id: "opt1", text: "int" },
          { id: "opt2", text: "char" },
          { id: "opt3", text: "float" },
          { id: "opt4", text: "str" },
        ],
        correctOptionId: "opt2",
        explanation: "Míg más nyelvekben van `char` típus az egyes karakterek számára, a Python az egyes karaktereket 1 hosszúságú sztringként kezeli."
      },
    ],
  },
  {
    id: "module-2",
    title: "Vezérlési szerkezetek",
    description: "Tanuld meg, hogyan irányítsd a programjaid folyamát.",
    lessons: [
      {
        id: "lesson-2-1",
        title: "Feltételes utasítások",
        content: [
          {
            type: "paragraph",
            text: "A feltételes utasítások (if, elif, else) lehetővé teszik, hogy bizonyos kódblokkokat hajts végre attól függően, hogy egy feltétel igaz vagy hamis.",
          },
          {
            type: "code",
            code: `homerseklet = 25

if homerseklet > 30:
    print("Forró nap van!")
elif homerseklet > 20:
    print("Kellemes nap van.")
else:
    print("Lehet, hogy hideg van.")`,
          },
        ],
      },
      {
        id: "lesson-2-2",
        title: "Ciklusok",
        content: [
          {
            type: "paragraph",
            text: "A ciklusokat egy kódblokk ismételt végrehajtására használjuk. A Pythonnak két fő ciklusa van: a `for` ciklus és a `while` ciklus.",
          },
          {
            type: "paragraph",
            text: "A `for` ciklust egy sorozat (például lista, tuple, dictionary, set vagy string) bejárására használjuk.",
          },
          {
            type: "code",
            code: `# Egy for ciklus, ami egy listán iterál végig
gyumolcsok = ["alma", "banán", "cseresznye"]
for gyumolcs in gyumolcsok:
    print(gyumolcs)`,
          },
          {
            type: "paragraph",
            text: "A `while` ciklus addig folytatódik, amíg egy feltétel igaz.",
          },
          {
            type: "code",
            code: `# Egy while ciklus
szamlalo = 0
while szamlalo < 5:
    print(f"A számláló értéke {szamlalo}")
    szamlalo += 1`
          }
        ],
      },
    ],
    quiz: [
      {
        id: "q-2-1",
        text: "Melyik kulcsszóval adhatunk hozzá egy másik feltételt egy `if` utasításhoz?",
        options: [
          { id: "opt1", text: "or if" },
          { id: "opt2", text: "else if" },
          { id: "opt3", text: "elif" },
          { id: "opt4", text: "then" },
        ],
        correctOptionId: "opt3",
        explanation: "A Python az `elif` (az 'else if' rövidítése) kulcsszót használja több feltétel sorozatos ellenőrzésére."
      },
    ],
  },
  {
    id: "module-3",
    title: "Függvények és modulok",
    description: "Szervezd a kódodat függvényekkel és modulokkal.",
    lessons: [
      {
        id: "lesson-3-1",
        title: "Függvények definiálása",
        content: [
            {
                type: "paragraph",
                text: "A függvények újrafelhasználható kódblokkok, amelyek egy adott feladatot hajtanak végre. Egy függvényt a `def` kulcsszóval definiálhatsz."
            },
            {
                type: "code",
                code: `def udvozol(nev):
    """Ez a függvény üdvözli a paraméterként átadott személyt."""
    print(f"Szia, {nev}!")

# A függvény hívása
udvozol("Aliz")`
            }
        ]
      }
    ],
    quiz: [
       {
        id: "q-3-1",
        text: "Melyik kulcsszóval definiálunk egy függvényt Pythonban?",
        options: [
          { id: "opt1", text: "function" },
          { id: "opt2", text: "def" },
          { id: "opt3", text: "fun" },
          { id: "opt4", text: "define" },
        ],
        correctOptionId: "opt2",
        explanation: "A `def` kulcsszóval kezdődik egy függvénydefiníció Pythonban."
      },
    ]
  }
];
