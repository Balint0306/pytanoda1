export type Question = {
  id: string;
  title?: string;
  text: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: string;
};

export type LessonTask = {
  description: string;
  initialCode: string;
  solution: string;
};

export type Lesson = {
  id: string;
  title: string;
  content: ({ type: "paragraph"; text: string } | { type: "code"; code: string })[];
  task: LessonTask;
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
        task: {
            description: "Írj egy Python programot, ami kiírja a képernyőre a 'Szia, PyTanoda!' szöveget.",
            initialCode: '# Írd ide a kódot',
            solution: 'print("Szia, PyTanoda!")'
        }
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
x = 10

# Lebegőpontos típusú változó
y = 3.14

# Szöveg típusú változó
udvozles = "Szia, PyTanoda"

# Logikai típusú változó
tanulok = True`,
          },
        ],
        task: {
            description: "Hozz létre egy 'nev' nevű változót, és add neki értékül a saját nevedet szövegként. Utána hozd létre egy 'kor' nevű változót, és add meg az életkorodat számként. Végül írasd ki őket a 'print()' függvénnyel.",
            initialCode: "# Hozz létre két változót és írasd ki őket",
            solution: `nev = "Gipsz Jakab"
kor = 30
print(nev)
print(kor)`
        }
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
       {
        id: "q-1-3",
        text: "Hogyan jelölünk megjegyzést a Python kódban?",
        options: [
          { id: "opt1", text: "// Ez egy megjegyzés" },
          { id: "opt2", text: "/* Ez egy megjegyzés */" },
          { id: "opt3", text: "# Ez egy megjegyzés" },
          { id: "opt4", text: "<!-- Ez egy megjegyzés -->" },
        ],
        correctOptionId: "opt3",
        explanation: "A Pythonban a '#' karakterrel kezdődő sorok számítanak megjegyzésnek, és a futtató figyelmen kívül hagyja őket."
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
        task: {
            description: "Írj egy programot, ami egy 'szam' változó értékétől függően kiírja, hogy 'Pozitív', 'Negatív' vagy 'Nulla'. Adj a 'szam' változónak egy értéket és teszteld!",
            initialCode: "szam = 5\n\n# Írd ide a feltételes logikát",
            solution: `szam = 5

if szam > 0:
    print("Pozitív")
elif szam < 0:
    print("Negatív")
else:
    print("Nulla")`
        }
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
        task: {
            description: "Használj egy 'for' ciklust, hogy kiírasd a számokat 1-től 10-ig. Segítség: a 'range(1, 11)' függvény egy sorozatot generál 1-től 10-ig.",
            initialCode: "# Írd ide a for ciklust",
            solution: `for i in range(1, 11):
    print(i)`
        }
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
      {
        id: "q-2-2",
        text: "Mi fog történni, ha a `while` ciklus feltétele sosem lesz hamis?",
        options: [
          { id: "opt1", text: "A ciklus egyszer lefut, majd leáll." },
          { id: "opt2", text: "A program hibát jelez." },
          { id: "opt3", text: "A ciklus végtelen ciklusba kerül." },
          { id: "opt4", text: "A ciklus nem fut le egyáltalán." },
        ],
        correctOptionId: "opt3",
        explanation: "Ha a `while` ciklus feltétele mindig igaz marad, a program végtelen ciklusba esik, és soha nem fejeződik be magától."
      }
    ],
  },
  {
    id: "module-3",
    title: "Adatszerkezetek",
    description: "Ismerd meg a Python beépített adatszerkezeteit.",
    lessons: [
      {
        id: "lesson-3-1",
        title: "Listák",
        content: [
            {
                type: "paragraph",
                text: "A lista egy rendezett és módosítható gyűjtemény. A listák szögletes zárójelekkel jönnek létre. Lehetővé teszik az ismétlődő elemeket."
            },
            {
                type: "code",
                code: `etel = ["pizza", "hamburger", "hotdog"]
print(etel)

# Elem hozzáadása
etel.append("sushi")
print(etel)

# Elem elérése index alapján
print(etel[0]) # 'pizza'

# Elem módosítása
etel[1] = "tészta"
print(etel)`
            }
        ],
        task: {
            description: "Hozz létre egy 'szinek' nevű listát a 'piros', 'zöld' és 'kék' elemekkel. Adj hozzá a listához a 'sárga' színt, majd írasd ki a teljes listát.",
            initialCode: "# Hozz létre egy listát és módosítsd",
            solution: `szinek = ["piros", "zöld", "kék"]
szinek.append("sárga")
print(szinek)`
        }
      },
      {
        id: "lesson-3-2",
        title: "Szótárak (Dictionaries)",
        content: [
            {
                type: "paragraph",
                text: "A szótár egy rendezetlen, módosítható és indexelt gyűjtemény. Kulcs:érték párokból áll. Kapcsos zárójelekkel hozzuk létre őket."
            },
            {
                type: "code",
                code: `auto = {
  "marka": "Ford",
  "modell": "Mustang",
  "evjarat": 1964
}
print(auto)

# Érték elérése kulcs alapján
print(auto["modell"]) # 'Mustang'

# Érték módosítása
auto["evjarat"] = 2024
print(auto)`
            }
        ],
        task: {
            description: "Hozz létre egy 'tanulo' szótárat 'nev' és 'kor' kulcsokkal, és adj nekik értékeket. Ezután adj hozzá egy új 'szak' kulcsot 'informatika' értékkel, és írasd ki a szótárat.",
            initialCode: "# Hozz létre és módosíts egy szótárat",
            solution: `tanulo = {
  "nev": "Anna",
  "kor": 21
}
tanulo["szak"] = "informatika"
print(tanulo)`
        }
      }
    ],
    quiz: [
       {
        id: "q-3-1",
        text: "Milyen zárójeleket használunk lista létrehozásához?",
        options: [
          { id: "opt1", text: "{}" },
          { id: "opt2", text: "()" },
          { id: "opt3", text: "[]" },
          { id: "opt4", text: "<>" },
        ],
        correctOptionId: "opt3",
        explanation: "A listákat Pythonban szögletes zárójelek `[]` közé tett, vesszővel elválasztott elemekkel definiáljuk."
      },
       {
        id: "q-3-2",
        text: "Hogyan érjük el egy szótárban lévő értéket?",
        options: [
          { id: "opt1", text: "A pozíciója alapján (pl. szotar[0])" },
          { id: "opt2", text: "A hozzá tartozó kulcs alapján (pl. szotar['kulcs'])" },
          { id: "opt3", text: "A .get() metódussal, de kulcs nélkül" },
          { id: "opt4", text: "A szótárak elemeit nem lehet közvetlenül elérni" },
        ],
        correctOptionId: "opt2",
        explanation: "A szótárakban az értékeket a hozzájuk rendelt egyedi kulcsok segítségével érhetjük el, pl. `szotar['kulcs']`."
      }
    ]
  },
  {
    id: "module-4",
    title: "Függvények és modulok",
    description: "Szervezd a kódodat újrafelhasználható blokkokba.",
    lessons: [
      {
        id: "lesson-4-1",
        title: "Függvények definiálása",
        content: [
            {
                type: "paragraph",
                text: "A függvények újrafelhasználható kódblokkok, amelyek egy adott feladatot hajtanak végre. Egy függvényt a `def` kulcsszóval definiálhatsz. A függvények fogadhatnak argumentumokat (adatokat) és adhatnak vissza eredményt."
            },
            {
                type: "code",
                code: `# Egyszerű függvény
def udvozol(nev):
    print(f"Szia, {nev}!")

# Függvény hívása
udvozol("Aliz")

# Függvény, ami visszatér egy értékkel
def osszead(a, b):
    return a + b

eredmeny = osszead(5, 3)
print(eredmeny) # 8`
            }
        ],
        task: {
            description: "Írj egy 'negyzet' nevű függvényt, ami egy számot vár paraméterként, és visszaadja annak a négyzetét. Hívd meg a függvényt a 7-es számmal és írasd ki az eredményt.",
            initialCode: "# Definiáld a 'negyzet' függvényt",
            solution: `def negyzet(szam):
    return szam * szam

eredmeny = negyzet(7)
print(eredmeny)`
        }
      }
    ],
    quiz: [
       {
        id: "q-4-1",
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
      {
        id: "q-4-2",
        text: "Melyik kulcsszóval adunk vissza értéket egy függvényből?",
        options: [
          { id: "opt1", text: "yield" },
          { id: "opt2", text: "send" },
          { id: "opt3", text: "return" },
          { id: "opt4", text: "give" },
        ],
        correctOptionId: "opt3",
        explanation: "A `return` utasítás kilép a függvényből, és opcionálisan visszaad egy értéket a hívó félnek."
      }
    ]
  }
];
