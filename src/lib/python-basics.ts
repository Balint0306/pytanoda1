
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
  solution?: string; 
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

export type Course = {
    id: string;
    title: string;
    description: string;
    modules: Module[];
};

export const pythonBasicsCourse: Course = {
  id: "python-basics",
  title: "Python Alapozó",
  description: "Kezdd az utazásodat a Python alapjaival a változóktól a függvényekig.",
  modules: [
  {
    id: "module-1",
    title: "1. Bevezetés és Alapok",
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
            text: "Több programozási paradigmát is támogat, beleértve a strukturált (különösen a procedurális), objektum-orientált és funkcionális programozást. Nézzük meg a klasszikus 'Helló, Világ!' példát. Ez a program kiírja a megadott szöveget a konzolra. A `print()` egy beépített függvény, ami ezt a feladatot végzi el.",
          },
          {
            type: "code",
            code: '// A print() függvény kiírja a zárójelben megadott szöveget a konzolra.\n// A szöveget idézőjelek (egyszeres \'\' vagy dupla "") közé kell tenni.\nprint("Helló, Világ!")',
          },
        ]
      },
      {
        id: "lesson-1-2",
        title: "Változók és Adattípusok",
        content: [
          {
            type: "paragraph",
            text: "A változók olyanok, mint a címkézett dobozok, amikben adatokat tárolhatunk. A Pythonban egy változó akkor jön létre, amikor először értéket adsz neki. Nem kell előre jelezned, hogy milyen típusú adatot fogsz benne tárolni.",
          },
          {
            type: "paragraph",
            text: "A leggyakoribb adattípusok a következők: szövegek (`str`), egész számok (`int`), lebegőpontos számok (törtek, `float`) és logikai értékek (`bool` - True vagy False).",
          },
          {
            type: "code",
            code: `# Szöveg (string) típusú változó létrehozása\n# Idézőjelek közé kell tenni az értékét.\nudvozles = "Szia, PyTanoda!"\nprint(udvozles)\n\n# Egész (integer) típusú változó\nev = 2024\nprint(ev)\n\n# Lebegőpontos (float) típusú változó\n# Tizedesvessző helyett pontot használunk.\narfolyam = 391.2\nprint(arfolyam)\n\n# Logikai (boolean) típusú változó\n# Csak két értéke lehet: True (igaz) vagy False (hamis). Fontos a nagy kezdőbetű!\nvan_e_kave = True\nprint(van_e_kave)`,
          },
          {
            type: "paragraph",
            text: "A `type()` függvénnyel bármikor ellenőrizheted egy változó típusát."
          },
          {
            type: "code",
            code: `nev = "Bálint"\nkor = 30\n\nprint(type(nev))  # <class 'str'>\nprint(type(kor))  # <class 'int'>`
          }
        ]
      },
      {
        id: "lesson-1-3",
        title: "Alapvető Műveletek",
        content: [
          {
            type: "paragraph",
            text: "A Python támogatja a szokásos aritmetikai műveleteket, mint az összeadás (`+`), kivonás (`-`), szorzás (`*`) és osztás (`/`).",
          },
          {
            type: "code",
            code: `a = 10\nb = 3\n\nosszeg = a + b      # 13\nkulonbseg = a - b   # 7\nszorzat = a * b     # 30\nhanyados = a / b    # 3.333...\n\nprint("Összeg:", osszeg)\nprint("Hányados:", hanyados)`
          },
          {
              type: "paragraph",
              text: "Vannak speciális operátorok is, mint a maradékos osztás (`%`), az egész osztás (`//`) vagy a hatványozás (`**`)."
          },
          {
            type: "code",
            code: `a = 10\nb = 3\n\n# Maradékos osztás: mennyi a maradék, ha a-t elosztjuk b-vel?\nmaradek = a % b     # 1 (mert 10 = 3*3 + 1)\nprint("Maradék:", maradek)\n\n# Egész osztás: az osztás egész részét adja vissza.\negesz_osztas = a // b # 3 (a 3.333... egész része)\nprint("Egész osztás:", egesz_osztas)\n\n# Hatványozás: 'a' a 'b'-edik hatványon\nhatvany = a ** b    # 1000 (10 a 3. hatványon, 10*10*10)\nprint("Hatvány:", hatvany)`
          },
          {
              type: "paragraph",
              text: "Szövegeket (stringeket) is \"összeadhatunk\". Ezt string konkatenációnak hívjuk, és a `+` operátorral fűzhetjük őket össze."
          },
          {
              type: "code",
              code: `keresztnev = "Bálint"\nvezeteknev = "Kovács"\n\n# A szóközre is szükség van a nevek között, azt is hozzá kell fűzni.\nteljes_nev = vezeteknev + " " + keresztnev \nprint(teljes_nev) # Kiírja: Kovács Bálint`
          }
        ]
      },
      {
        id: "lesson-1-4",
        title: "Felhasználói Bemenet",
        content: [
          {
            type: "paragraph",
            text: "Gyakran szeretnénk adatokat bekérni a program futása közben a felhasználótól. Erre az `input()` függvényt használhatjuk. Ami fontos: ez a függvény **mindig szöveg (`str`) típussal** tér vissza, még akkor is, ha a felhasználó számot ír be."
          },
          {
            type: "code",
            code: `# Az input() függvény a zárójelben megadott szöveget írja ki a felhasználónak.\nnev = input("Hogy hívnak? ")\nprint("Szia, " + nev + "!")`
          },
          {
            type: "paragraph",
            text: "Ha számokkal szeretnénk dolgozni, az `input()` által visszaadott értéket át kell alakítanunk (ezt \"cast\"-olásnak hívjuk) a megfelelő típusra az `int()` vagy `float()` függvényekkel."
          },
          {
            type: "code",
            code: `# Figyelmeztetés: Ez a kód hibát dob, ha a felhasználó nem számot ír be!\nkor_str = input("Hány éves vagy? ")\nprint("A beírt adat típusa:", type(kor_str)) # <class 'str'>\n\n# Átalakítás egész számmá az int() függvénnyel\nkor_szam = int(kor_str)\nprint("Az átalakított adat típusa:", type(kor_szam)) # <class 'int'>\n\nszuletesi_ev = 2024 - kor_szam\n\n# Kiíratáshoz a számot vissza kell alakítani stringgé a str() függvénnyel, hogy hozzáfűzhessük a szöveghez.\nprint("Te körülbelül " + str(szuletesi_ev) + "-ban születtél.")`
          }
        ]
      }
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
        text: "Milyen adattípust ad vissza az `input()` függvény?",
        options: [
          { id: "opt1", text: "int" },
          { id: "opt2", text: "bool" },
          { id: "opt3", text: "float" },
          { id: "opt4", text: "str" },
        ],
        correctOptionId: "opt4",
        explanation: "Az `input()` függvény mindig string (str) típusként olvassa be a felhasználói bemenetet, még akkor is, ha a felhasználó számokat ír be."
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
        explanation: "A Pythonban a `#` karakterrel kezdődő sorok számítanak megjegyzésnek, és a futtató figyelmen kívül hagyja őket."
      },
       {
        id: "q-1-4",
        text: "Mi az eredménye a `10 // 3` műveletnek?",
        options: [
          { id: "opt1", text: "3.333" },
          { id: "opt2", text: "1" },
          { id: "opt3", text: "3" },
          { id: "opt4", text: "Hiba" },
        ],
        correctOptionId: "opt3",
        explanation: "A `//` operátor az egész osztás jele, ami az osztás egész részét adja vissza, a maradékot eldobja."
      }
    ],
  },
  {
    id: "module-2",
    title: "2. Vezérlési Szerkezetek",
    description: "Tanuld meg, hogyan irányítsd a programjaid folyamát.",
    lessons: [
      {
        id: "lesson-2-1",
        title: "Feltételes Utasítások",
        content: [
          {
            type: "paragraph",
            text: "A feltételes utasítások (`if`, `elif`, `else`) teszik lehetővé, hogy a programunk döntéseket hozzon. Bizonyos kódblokkokat csak akkor hajt végre, ha egy feltétel igaz (`True`), másokat pedig akkor, ha hamis (`False`).",
          },
          {
            type: "paragraph",
            text: "A program folyamatát egy elágazáshoz hasonlíthatjuk: ha a feltétel teljesül, az egyik úton megy tovább, ha nem, akkor a másikon. Az `if`-et mindig egy feltétel követi, aminek a végén kettőspont `:` áll. Az alá tartozó, behúzással jelölt kódblokk csak akkor fut le, ha a feltétel igaz."
          },
          {
            type: "code",
            code: `kor = int(input("Hány éves vagy? "))

# Ha a kor nagyobb vagy egyenlő, mint 18...
if kor >= 18:
    # ...akkor ez a blokk lefut.
    print("Elmúltál 18, vehetsz mozijegyet.")

# Ha a fenti feltétel nem volt igaz...
else:
    # ...akkor ez a blokk fut le.
    print("Még nem múltál el 18, sajnos nem vehetsz jegyet egyedül.")`,
          },
          {
            type: "paragraph",
            text: "Használhatunk `elif` (else if) szerkezetet is, hogy több feltételt is megvizsgáljunk sorban."
          },
           {
            type: "code",
            code: `homerseklet = 25

if homerseklet > 30:
    print("Forró nap van!")
elif homerseklet > 20:
    print("Kellemes nap van.")
else:
    print("Lehet, hogy hideg van.")`
           },
           {
            type: "paragraph",
            text: "A feltételekben összehasonlító operátorokat használunk, mint a `>` (nagyobb), `<` (kisebb), `==` (egyenlő), `!=` (nem egyenlő), `>=` (nagyobb vagy egyenlő), `<=` (kisebb vagy egyenlő)."
          }
        ]
      },
      {
        id: "lesson-2-2",
        title: "Logikai Operátorok",
        content: [
          {
            type: "paragraph",
            text: "Összetettebb feltételeket is létrehozhatunk a `and` (és), `or` (vagy), és `not` (nem) logikai operátorok segítségével."
          },
          {
            type: "paragraph",
            text: "`and`: Akkor igaz, ha **mindkét** feltétel igaz.\n`or`: Akkor igaz, ha **legalább az egyik** feltétel igaz.\n`not`: Megfordítja a feltétel logikai értékét (igazból hamis lesz, hamisból igaz)."
          },
          {
            type: "code",
            code: `napsutes = True
hetvege = False

# and: mindkettőnek igaznak kell lennie
if napsutes and hetvege:
    print("Szuper, menjünk a strandra!")
else:
    print("Ma nem megyünk strandra.")

# or: elég, ha az egyik igaz
if napsutes or hetvege:
    print("Legalább az idő jó, vagy hétvége van, már ez is valami!")
else:
    print("Hétköznap van és rossz idő...")

# not: megfordítja a feltételt
if not napsutes:
    print("Vigyél esernyőt!")`
          }
        ]
      },
      {
        id: "lesson-2-3",
        title: "While Ciklus",
        content: [
          {
            type: "paragraph",
            text: "A `while` ciklus addig ismétli a benne lévő kódblokkot, amíg a megadott feltétele igaz. Fontos gondoskodni róla, hogy a feltétel előbb-utóbb hamissá váljon, különben a programunk végtelen ciklusba kerül, és soha nem áll le!"
          },
          {
            type: "code",
            code: `# Egy while ciklus, ami visszaszámol 5-től 1-ig
szamlalo = 5
while szamlalo > 0:
    print(szamlalo)
    # Csökkentjük a számláló értékét, hogy a ciklus véget érjen
    szamlalo = szamlalo - 1 # Vagy röviden: szamlalo -= 1
print("Indulás!")`
          },
          {
            type: "paragraph",
            text: "A `break` utasítással azonnal ki tudunk lépni egy ciklusból, a `continue` utasítással pedig a ciklus aktuális iterációjának hátralévő részét ugorhatjuk át, és a következő iterációval folytathatjuk."
          },
          {
            type: "code",
            code: `szam = 0
while szam < 10:
    szam += 1 # Növeljük a számot
    if szam == 5:
        print("Az 5-ös számot átugorjuk.")
        continue     # Innentől a ciklusmag többi része nem fut le, ugrunk a következő iterációra
    
    if szam == 8:
        print("A ciklus megszakad a 8-as számnál.")
        break # A ciklus azonnal véget ér

    print(szam) # Kiírja a számot`
          }
        ]
      },
      {
        id: "lesson-2-4",
        title: "For Ciklus és a Range",
        content: [
          {
            type: "paragraph",
            text: "A `for` ciklust leggyakrabban arra használjuk, hogy egy adatsorozat minden elemén végigmenjünk. A `range()` függvény tökéletes partner ehhez, mert számsorozatokat tud generálni."
          },
          {
            type: "paragraph",
            text: "`range(stop)`: 0-tól `stop-1`-ig generál számokat.\n`range(start, stop)`: `start`-tól `stop-1`-ig generál számokat.\n`range(start, stop, step)`: `start`-tól `stop-1`-ig generál számokat `step` lépésközzel."
          },
          {
            type: "code",
            code: `# Egy for ciklus, ami 5-ször fut le (a 'ciklusvaltozo' értéke 0, 1, 2, 3, 4 lesz)
for ciklusvaltozo in range(5):
    print(f"Ez a(z) {ciklusvaltozo + 1}. kör a ciklusban.")

print("---")

# Ciklus 2-től 7-ig (a 8 már nincs benne!)
print("Számok 2-től 7-ig:")
for i in range(2, 8):
    print(i)
    
print("---")
    
# Ciklus 10-től 0-ig, 2-esével csökkenve
print("Visszaszámlálás 2-esével:")
for i in range(10, -1, -2):
    print(i)`
          }
        ]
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
      },
      {
        id: "q-2-3",
        text: "Milyen értékeket fog kiírni a `for i in range(1, 4): print(i)` kód?",
        options: [
          { id: "opt1", text: "1, 2, 3, 4" },
          { id: "opt2", text: "1, 2, 3" },
          { id: "opt3", text: "0, 1, 2, 3" },
          { id: "opt4", text: "4" },
        ],
        correctOptionId: "opt2",
        explanation: "A `range(1, 4)` a számokat 1-től (beleértve) 4-ig (kizárva) generálja le, tehát az értékek 1, 2 és 3 lesznek."
      }
    ],
  },
  {
    id: "module-3",
    title: "3. Adatszerkezetek I.",
    description: "Ismerd meg a Python beépített adatszerkezeteit.",
    lessons: [
      {
        id: "lesson-3-1",
        title: "Listák Alapjai",
        content: [
            {
                type: "paragraph",
                text: "A lista egy rendezett és módosítható gyűjtemény. A listák szögletes zárójelekkel `[]` jönnek létre, elemeiket vesszővel választjuk el. Lehetővé teszik az ismétlődő elemeket, és különböző típusú adatokat is tárolhatunk bennük egyszerre."
            },
            {
                type: "code",
                code: `# Üres lista létrehozása\nures_lista = []\n\n# Lista létrehozása elemekkel\npicek = ["sajt", "sonka", "gomba"]\nprint(picek)\n\n# Vegyes típusú lista\nvegyes_lista = ["szöveg", 123, True, 3.14]\nprint(vegyes_lista)`
            },
            {
                type: "paragraph",
                text: "Az egyes elemeket az indexük alapján érhetjük el. Fontos, hogy a számozás 0-val kezdődik! Tehát az első elem indexe 0, a másodiké 1, és így tovább."
            },
            {
                type: "code",
                code: `etel = ["pizza", "hamburger", "hotdog"]\n\n# Elem elérése index alapján\nelso_etel = etel[0] # 'pizza'\nmasodik_etel = etel[1] # 'hamburger'\nprint("Az első étel:", elso_etel)\n\n# Elem módosítása\netel[1] = "tészta"\nprint("Módosított lista:", etel) # ['pizza', 'tészta', 'hotdog']`
            }
        ]
      },
      {
        id: "lesson-3-2",
        title: "Lista Metódusok",
        content: [
            {
                type: "paragraph",
                text: "A listáknak számos beépített metódusa van, amelyekkel egyszerűen módosíthatjuk őket. Ezeket a lista neve után ponttal és a metódus nevével hívhatjuk meg."
            },
            {
                type: "code",
                code: `gyumolcsok = ["alma", "banán", "cseresznye"]\nprint("Eredeti lista:", gyumolcsok)\n\n# Elem hozzáadása a végéhez az .append() metódussal\ngyumolcsok.append("narancs")\nprint("Append után:", gyumolcsok)\n\n# Elem beszúrása adott indexre (0. helyre) az .insert() metódussal\ngyumolcsok.insert(0, "eper")\nprint("Insert után:", gyumolcsok)\n\n# Elem eltávolítása érték alapján a .remove() metódussal\ngyumolcsok.remove("alma")\nprint("Remove után:", gyumolcsok)\n\n# Elem eltávolítása index alapján a .pop() metódussal (a 2. indexű elemet törli)\ngyumolcsok.pop(2)\nprint("Pop után:", gyumolcsok)\n\n# Lista megfordítása a .reverse() metódussal\ngyumolcsok.reverse()\nprint("Reverse után:", gyumolcsok)\n\n# Lista rendezése a .sort() metódussal (ABC sorrendbe)\ngyumolcsok.sort()\nprint("Sort után:", gyumolcsok)`
            }
        ]
      },
      {
        id: "lesson-3-3",
        title: "Ciklusok és Listák",
        content: [
            {
                type: "paragraph",
                text: "A `for` ciklus tökéletes arra, hogy egy lista minden elemén végigmenjünk és valamilyen műveletet végezzünk velük."
            },
            {
                type: "code",
                code: `szamok = [10, 20, 30, 40, 50]\nosszeg = 0\n\n# A 'szam' változó minden cikluslépésben felveszi a lista soron következő elemét\nfor szam in szamok:\n    osszeg = osszeg + szam\n\nprint(f"A számok összege: {osszeg}") # A számok összege: 150`
            },
            {
              type: "paragraph",
              text: "A `len()` függvénnyel lekérdezhetjük egy lista hosszát (az elemek számát). Ezt kombinálhatjuk a `range()` függvénnyel, ha az indexekre is szükségünk van."
            },
            {
              type: "code",
              code: `nevek = ["Laura", "Bálint", "Cecília"]\nprint("A lista hossza:", len(nevek)) # 3\n\n# Lista bejárása indexekkel\nfor i in range(len(nevek)):\n    print(f"A {i}. indexű elem: {nevek[i]}")`
            }
        ]
      },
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
        text: "Melyik metódus ad hozzá elemet egy lista végéhez?",
        options: [
          { id: "opt1", text: "insert()" },
          { id: "opt2", text: "add()" },
          { id: "opt3", text: "push()" },
          { id: "opt4", text: "append()" },
        ],
        correctOptionId: "opt4",
        explanation: "Az `append()` metódus egy elemet ad hozzá a lista végéhez."
      },
       {
        id: "q-3-3",
        text: "Mi a `pop()` metódus feladata, ha nem adunk meg neki argumentumot?",
        options: [
          { id: "opt1", text: "Törli a lista első elemét." },
          { id: "opt2", text: "Törli a lista utolsó elemét." },
          { id: "opt3", text: "Törli az egész listát." },
          { id: "opt4", text: "Hibát okoz." },
        ],
        correctOptionId: "opt2",
        explanation: "Ha a `pop()` metódusnak nem adunk meg indexet, alapértelmezetten az utolsó elemet veszi ki és törli a listából."
      }
    ]
  },
  {
    id: "module-4",
    title: "4. Adatszerkezetek II.",
    description: "Folytatjuk az adatszerkezetek megismerését.",
    lessons: [
        {
            id: "lesson-4-1",
            title: "Tuple-ök (Tuples)",
            content: [
                {
                    type: "paragraph",
                    text: "A tuple (ejtsd: 'tupöl' vagy 'tápl') egy rendezett, de **módosíthatatlan** (immutable) gyűjtemény. Kerek zárójelekkel `()` hozzuk létre. Mivel nem módosítható, általában gyorsabb, mint a lista, és biztonságosabb az adatok integritásának megőrzésére."
                },
                {
                    type: "code",
                    code: `koordinatak = (10.0, 20.0, "z")\nprint(koordinatak[0]) # 10.0\n\n# A következő sor hibát okozna, mert a tuple elemei nem módosíthatók:\n# koordinatak[0] = 15.0\n# TypeError: 'tuple' object does not support item assignment\n\n# A tuple-öket 'kicsomagolhatjuk' (unpacking) változókba\nx, y, z = koordinatak\nprint(f"x: {x}, y: {y}, z: {z}")`
                }
            ]
        },
        {
            id: "lesson-4-2",
            title: "Szótárak (Dictionaries)",
            content: [
                {
                    type: "paragraph",
                    text: "A szótár (dictionary) egy kulcs:érték párokból álló, módosítható gyűjtemény. Kapcsos zárójelekkel `{}` hozzuk létre őket. Minden kulcsnak egyedinek kell lennie. Olyan, mint egy valódi szótár, ahol minden szó (kulcs) mellett ott van a jelentése (érték)."
                },
                {
                    type: "code",
                    code: `auto = {\n    "marka": "Ford",\n    "modell": "Mustang",\n    "evjarat": 1964\n}\nprint(auto)\n    \n# Érték elérése kulcs alapján\nprint(auto["modell"]) # 'Mustang'\n\n# Biztonságosabb elérés a .get() metódussal (nem dob hibát, ha nincs a kulcs)\nprint(auto.get("szin")) # None (mert nincs 'szin' kulcs)\nprint(auto.get("szin", "nincs megadva")) # 'nincs megadva'\n\n# Érték módosítása\nauto["evjarat"] = 2024\nprint(auto)\n\n# Új kulcs-érték pár hozzáadása\nauto["szin"] = "piros"\nprint(auto)\n\n# Elem törlése\nauto.pop("szin")\nprint(auto)`
                }
            ]
        },
        {
            id: "lesson-4-3",
            title: "Szótárak Bejárása",
            content: [
                {
                    type: "paragraph",
                    text: "A szótárakat is bejárhatjuk `for` ciklussal, többféle módon."
                },
                {
                    type: "code",
                    code: `auto = {"marka": "Ford", "modell": "Mustang", "evjarat": 1964}\n\n# Alapértelmezetten a kulcsokon iterál végig\nprint("--- Kulcsok: ---")\nfor kulcs in auto:\n    print(kulcs)\n\n# Értékek bejárása a .values() metódussal\nprint("\\n--- Értékek: ---")\nfor ertek in auto.values():\n    print(ertek)\n\n# Kulcsok és értékek bejárása egyszerre a .items() metódussal\nprint("\\n--- Kulcsok és értékek: ---")\nfor kulcs, ertek in auto.items():\n    print(f"{kulcs}: {ertek}")`
                }
            ]
        },
        {
            id: "lesson-4-4",
            title: "Halmazok (Sets)",
            content: [
                {
                    type: "paragraph",
                    text: "A halmaz (set) egy rendezetlen és indexeletlen gyűjtemény, ami **nem engedélyezi az ismétlődő elemeket**. Kapcsos zárójelekkel `{}` hozzuk létre, mint a szótárat, de kulcs-érték párok nélkül. Különösen hasznos, ha egyedi elemeket akarunk tárolni, vagy halmazműveleteket (metszet, unió) szeretnénk végezni."
                },
                {
                    type: "code",
                    code: `# A duplikált elemek automatikusan eltűnnek\negyedi_szamok = {1, 2, 3, 2, 1, 4}\nprint(egyedi_szamok) # {1, 2, 3, 4}\n    \n# Elem hozzáadása az .add() metódussal\negyedi_szamok.add(5)\nprint(egyedi_szamok) # {1, 2, 3, 4, 5}\n\n# Hiába próbáljuk hozzáadni ugyanazt, nem fog változni\negyedi_szamok.add(5)\nprint(egyedi_szamok)\n\n# Elem eltávolítása a .remove() metódussal (hibát dob, ha az elem nincs benne)\negyedi_szamok.remove(2) \nprint(egyedi_szamok)\n\n# Elem eltávolítása a .discard() metódussal (nem dob hibát, ha nincs benne)\negyedi_szamok.discard(10)\nprint(egyedi_szamok)`
                }
            ]
        }
    ],
    quiz: [
        {
            id: "q-4-1",
            text: "Hogyan érjük el egy szótárban lévő értéket?",
            options: [
              { id: "opt1", text: "A pozíciója alapján (pl. szotar[0])" },
              { id: "opt2", text: "A hozzá tartozó kulcs alapján (pl. szotar['kulcs'])" },
              { id: "opt3", text: "A .get() metódussal, de kulcs nélkül" },
              { id: "opt4", text: "A szótárak elemeit nem lehet közvetlenül elérni" },
            ],
            correctOptionId: "opt2",
            explanation: "A szótárakban az értékeket a hozzájuk rendelt egyedi kulcsok segítségével érhetjük el, pl. `szotar['kulcs']`."
        },
        {
            id: "q-4-2",
            text: "Melyik adatszerkezet nem engedélyezi az ismétlődő elemeket?",
            options: [
              { id: "opt1", text: "Lista (List)" },
              { id: "opt2", text: "Tuple" },
              { id: "opt3", text: "Szótár (Dictionary)" },
              { id: "opt4",text: "Halmaz (Set)" },
            ],
            correctOptionId: "opt4",
            explanation: "A halmaz (set) definíció szerint egyedi elemeket tartalmaz, és automatikusan kiszűri a duplikátumokat."
        },
        {
            id: "q-4-3",
            text: "Mi a legfőbb különbség a lista és a tuple között?",
            options: [
              { id: "opt1", text: "A listák csak számokat, a tuple-ök csak szöveget tárolhatnak." },
              { id: "opt2", text: "A listák módosíthatók (mutable), a tuple-ök nem (immutable)." },
              { id: "opt3", text: "A tuple-ök rendezetlenek, a listák rendezettek." },
              { id: "opt4", text: "Nincs különbség, csak a nevük más." },
            ],
            correctOptionId: "opt2",
            explanation: "A legfontosabb különbség, hogy a listák elemeit létrehozás után is meg lehet változtatni, hozzáadni, törölni, míg a tuple-ök állandóak."
        }
    ]
  },
  {
    id: "module-5",
    title: "5. Függvények",
    description: "Szervezd a kódodat újrafelhasználható blokkokba.",
    lessons: [
      {
        id: "lesson-5-1",
        title: "Függvények Definiálása és Hívása",
        content: [
            {
                type: "paragraph",
                text: "A függvények újrafelhasználható kódblokkok, amelyek egy adott feladatot hajtanak végre. Ahelyett, hogy ugyanazt a kódsort többször leírnánk, létrehozhatunk egy függvényt, és azt hívhatjuk meg, ahányszor csak szükségünk van rá. Egy függvényt a `def` kulcsszóval definiálhatsz."
            },
            {
                type: "code",
                code: `# Egyszerű függvény definiálása, ami nem fogad adatot\ndef udvozlet():\n    print("Helló a függvényemből!")\n    print("Ez egy másik sor.")\n\n# A függvény önmagában nem csinál semmit, amíg meg nem hívjuk.\n# Függvény hívása:\nudvozlet()\nudvozlet() # Meghívhatjuk többször is`
            },
            {
              type: "paragraph",
              text: "A függvények fogadhatnak bemeneti adatokat, ezeket paramétereknek (a definíciónál) vagy argumentumoknak (a hívásnál) nevezzük. Ez teszi őket igazán rugalmassá."
            },
            {
              type: "code",
              code: `# Függvény definiálása egy 'nev' paraméterrel\ndef udvozol_nevvel(nev):\n    # A 'nev' változó a függvényen belül használható\n    print(f"Szia, {nev}!")\n\n# Függvény hívása különböző argumentumokkal\nudvozol_nevvel("Laura")\nudvozol_nevvel("Bálint")`
            }
        ]
      },
      {
        id: "lesson-5-2",
        title: "Visszatérési Értékek",
        content: [
          {
            type: "paragraph",
            text: "A függvények nem csak műveleteket végezhetnek (mint a `print()`), hanem eredményt is visszaadhatnak a hívás helyére. Ezt a `return` kulcsszóval tehetjük meg. Amikor egy függvény eléri a `return` utasítást, azonnal befejezi a futását és visszaadja a megadott értéket. Az értéket ezután egy változóban tárolhatjuk."
          },
          {
            type: "code",
            code: `# Függvény, ami összead két számot és visszatér az eredménnyel\ndef osszead(a, b):\n    eredmeny = a + b\n    return eredmeny\n\n# Meghívjuk a függvényt, és az eredményt eltároljuk egy változóban\nszam = osszead(5, 3)\nprint(szam) # 8\n\n# A visszatérési értéket közvetlenül is felhasználhatjuk\nif osszead(10, 2) > 10:\n    print("Az összeg nagyobb, mint 10.")`
          }
        ]
      },
      {
        id: "lesson-5-3",
        title: "Argumentumok Típusai",
        content: [
            {
                type: "paragraph",
                text: "A függvényeknek többféleképpen adhatunk át argumentumokat: pozíció szerint, kulcsszóval, és használhatunk alapértelmezett értékeket is."
            },
            {
                type: "code",
                code: `# 1. Pozíciós argumentumok (a sorrend számít!)\ndef elvon(a, b):\n    return a - b\n\nprint(elvon(10, 3)) # 7\nprint(elvon(3, 10)) # -7\n\n# 2. Kulcsszavas argumentumok (a sorrend nem számít)\ndef teljes_nev(keresztnev, vezeteknev):\n    print(f"A név: {vezeteknev} {keresztnev}")\n\nteljes_nev(vezeteknev="Kovács", keresztnev="Laura") # A sorrend felcserélhető\n\n# 3. Alapértelmezett argumentum\ndef udvozol(nev, udvozles="Szia"):\n    print(f"{udvozles}, {nev}!")\n\n# Ha nem adjuk meg az 'udvozles' argumentumot, az alapértelmezettet használja\nudvozol("Bálint") # Szia, Bálint!\n\n# De felülírhatjuk, ha akarjuk\nudvozol("Laura", "Jó napot") # Jó napot, Laura!`
            }
        ]
      }
    ],
    quiz: [
       {
        id: "q-5-1",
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
        id: "q-5-2",
        text: "Melyik kulcsszóval adunk vissza értéket egy függvényből?",
        options: [
          { id: "opt1", text: "yield" },
          { id: "opt2", text: "send" },
          { id: "opt3", text: "return" },
          { id: "opt4", text: "give" },
        ],
        correctOptionId: "opt3",
        explanation: "A `return` utasítás kilép a függvényből, és opcionálisan visszaad egy értéket a hívó félnek."
      },
      {
        id: "q-5-3",
        text: "Mi történik, ha egy alapértelmezett argumentummal rendelkező függvényt anélkül hívunk meg, hogy értéket adnánk neki?",
        options: [
          { id: "opt1", text: "A program hibát jelez." },
          { id: "opt2", text: "A függvény `None` értéket használ." },
          { id: "opt3", text: "A függvény az előre megadott alapértelmezett értéket használja." },
          { id: "opt4", text: "A függvény üres stringet használ." },
        ],
        correctOptionId: "opt3",
        explanation: "Az alapértelmezett argumentumok lényege, hogy ha nem adunk meg értéket a híváskor, a definíciónál megadott alapértelmezett érték kerül felhasználásra."
      }
    ]
  },
  {
    id: "module-6",
    title: "6. Modulok és csomagok",
    description: "Tanuld meg, hogyan szervezd és használd újra a kódodat modulok segítségével.",
    lessons: [
        {
            id: "lesson-6-1",
            title: "Modulok Használata",
            content: [
                {
                    type: "paragraph",
                    text: "A modulok lényegében Python fájlok, amik függvényeket, osztályokat és változókat tartalmazhatnak. Segítségükkel logikailag szervezheted a kódodat, és elkerülheted, hogy egyetlen hatalmas fájlba írj mindent. Az `import` utasítással tölthetsz be egy modult."
                },
                {
                    type: "paragraph",
                    text: "A Python rengeteg beépített modullal rendelkezik, ezt hívjuk Standard Library-nek. Ilyen például a `math` a matematikai műveletekhez, vagy a `random` a véletlenszám-generáláshoz."
                },
                {
                    type: "code",
                    code: `# A 'math' modul importálása\nimport math\n\n# A modulban lévő PI konstans használata\nprint(math.pi) # 3.14159...\n\n# A modulban lévő sqrt (négyzetgyök) függvény használata\nprint(math.sqrt(16)) # 4.0\n\n# A 'random' modul importálása\nimport random\n\n# Véletlen egész szám generálása 1 és 10 között (mindkettőt beleértve)\nprint(random.randint(1, 10))`
                }
            ]
        },
        {
            id: "lesson-6-2",
            title: "Importálási Módok",
            content: [
                {
                    type: "paragraph",
                    text: "Többféleképpen importálhatunk. Importálhatjuk az egész modult, adhatunk neki egy rövidebb nevet (aliast), vagy importálhatjuk csak a szükséges részeket."
                },
                {
                    type: "code",
                    code: `# 1. Teljes modul importálása. Ilyenkor a modul nevével kell hivatkozni az elemeire.\nimport random\nprint(random.randint(1, 5))\n\n# 2. Modul importálása más néven (alias) az "as" kulcsszóval. Ez akkor hasznos, ha a modul neve hosszú.\nimport random as r\nprint(r.randint(1, 5))\n\n# 3. Csak egy konkrét függvény importálása a "from" kulcsszóval. Ilyenkor nem kell a modul neve elé.\nfrom random import randint, choice\nprint(randint(1, 5))\nprint(choice(['fej', 'írás']))\n\n# 4. A modul összes elemének importálása (NE HASZNÁLD, mert névütközést okozhat és követhetetlenné teszi a kódot!)\n# from random import *`
                }
            ]
        },
        {
            id: "lesson-6-3",
            title: "Saját Modulok Készítése",
            content: [
                {
                    type: "paragraph",
                    text: "Saját modult is könnyedén készíthetsz. Csak mentsd el a Python kódodat egy `.py` kiterjesztésű fájlba. Például, ha van egy `seged.py` fájlod a következő tartalommal:"
                },
                {
                    type: "code",
                    code: `# seged.py fájl tartalma\n\ndef koszon(nev):\n    print(f"Szia, {nev} a saját modulomból!")\n\nPI = 3.14`
                },
                {
                    type: "paragraph",
                    text: "Akkor egy másik fájlban, ami **ugyanabban a mappában van**, importálhatod és használhatod a `koszon()` függvényt és a `PI` változót."
                },
                {
                    type: "code",
                    code: `# foprogram.py fájl tartalma\nimport seged\n\nseged.koszon("Laura") # Szia, Laura a saját modulomból!\n\nterulet = seged.PI * (10**2)\nprint(f"A kör területe: {terulet}")`
                }
            ]
        }
    ],
    quiz: [
        {
            id: "q-6-1",
            text: "Hogyan importáljuk a `random` modult a programunkba?",
            options: [
              { id: "opt1", text: "include random" },
              { id: "opt2", text: "using random" },
              { id: "opt3", text: "import random" },
              { id: "opt4", text: "load random" },
            ],
            correctOptionId: "opt3",
            explanation: "Az `import random` utasítás betölti a `random` modult, így hozzáférhetünk a benne definiált függvényekhez."
        },
        {
            id: "q-6-2",
            text: "Ha csak a `pi` konstanst szeretnéd importálni a `math` modulból, melyik szintaxis helyes?",
            options: [
                { id: "opt1", text: "import pi from math" },
                { id: "opt2", text: "from math import pi" },
                { id: "opt3", text: "math.import(pi)" },
                { id: "opt4", text: "import math.pi" },
            ],
            correctOptionId: "opt2",
            explanation: "A `from <modul> import <elem>` szintaxissal egy modulból specifikus részeket importálhatunk, így nem kell a modul nevét használni a hivatkozáskor."
        },
        {
            id: "q-6-3",
            text: "Mire jó az `as` kulcsszó importáláskor?",
            options: [
                { id: "opt1", text: "Csak bizonyos típusú moduloknál használható." },
                { id: "opt2", text: "Lehetővé teszi, hogy egy modulnak rövidebb, kényelmesebb nevet (aliast) adjunk." },
                { id: "opt3", text: "A modul egy függvényét futtatja importáláskor." },
                { id: "opt4", text: "Semmire, ez nem valós Python kulcsszó." },
            ],
            correctOptionId: "opt2",
            explanation: "Az aliasok, pl. `import math as m`, rövidebbé és olvashatóbbá tehetik a kódot, különösen hosszú modulnevek esetén."
        }
    ]
  },
  {
    id: "module-7",
    title: "7. Hibakezelés",
    description: "Tanuld meg, hogyan kezeld a hibákat és kivételeket a programjaidban.",
    lessons: [
        {
            id: "lesson-7-1",
            title: "Try és Except",
            content: [
                {
                    type: "paragraph",
                    text: "A programjaink futás közben hibára futhatnak. Például, ha egy számot próbálunk nullával elosztani, vagy ha a felhasználó szám helyett szöveget ír be. A `try...except` blokk lehetővé teszi, hogy ezeket a hibákat (kivételeket) elkapjuk, és kezeljük őket anélkül, hogy a programunk leállna."
                },
                {
                    type: "code",
                    code: `try:\n    # Ide kerül a kód, ami hibát okozhat\n    szam_str = input("Adj meg egy számot: ")\n    szam = int(szam_str)\n    print(f"A szám négyzete: {szam ** 2}")\nexcept ValueError:\n    # Ez a blokk akkor fut le, ha a try blokkban ValueError típusú hiba történik\n    print("Hoppá! Ez nem egy érvényes szám volt.")`
                },
                {
                    type: "paragraph",
                    text: "Ez a kód megpróbálja a felhasználói bemenetet számmá alakítani. Ha a felhasználó szöveget ír be, `ValueError` kivétel keletkezik, amit az `except` blokk elkap, és a program nem omlik össze, hanem egy barátságos üzenetet ír ki."
                }
            ]
        },
        {
            id: "lesson-7-2",
            title: "Több Except Blokk",
            content: [
              {
                type: "paragraph",
                text: "Egy `try` blokkhoz több `except` ágat is csatolhatunk, hogy különböző típusú hibákat külön kezeljünk. A Python fentről lefelé halad, és az első illeszkedő `except` blokkot fogja végrehajtani."
              },
              {
                type: "code",
                code: `try:\n    szam1 = int(input("Adj meg egy számot (osztandó): "))\n    szam2 = int(input("Adj meg egy másik számot (osztó): "))\n    eredmeny = szam1 / szam2\n    print(f"Az eredmény: {eredmeny}")\nexcept ValueError:\n    # Ez csak akkor fut le, ha az int() átalakítás nem sikerül\n    print("Csak számokat lehet megadni!")\nexcept ZeroDivisionError:\n    # Ez csak akkor fut le, ha 0-val próbáltunk osztani\n    print("Nullával nem lehet osztani!")`
              },
              {
                type: "paragraph",
                text: "Írhatunk egy általános `except` blokkot is a végére, ami minden egyéb, előre nem látott hibát elkap. Bár ez hasznos lehet, érdemes minél specifikusabb hibákat kezelni."
              }
            ]
        },
        {
            id: "lesson-7-3",
            title: "Finally és Else",
            content: [
                {
                    type: "paragraph",
                    text: "A `try...except` szerkezetet kibővíthetjük `else` és `finally` ágakkal is."
                },
                {
                    type: "paragraph",
                    text: "Az `else` blokk akkor fut le, ha a `try` blokkban **nem történt** hiba."
                },
                {
                    type: "paragraph",
                    text: "A `finally` blokk **mindig lefut**, függetlenül attól, hogy történt-e hiba vagy sem. Ez ideális 'takarító' műveletekhez, például egy fájl bezárásához, amit mindenképp meg kell tennünk."
                },
                {
                    type: "code",
                    code: `try:\n    szam = int(input("Adj meg egy számot: "))\nexcept ValueError:\n    print("Ez nem volt szám.")\nelse:\n    # Ez a blokk csak akkor fut le, ha a try blokk sikeres volt\n    print(f"A megadott szám kétszerese: {szam * 2}")\nfinally:\n    # Ez a blokk mindig lefut, akár volt hiba, akár nem.\n    print("A program ezen része lefutott.")`
                }
            ]
        }
    ],
    quiz: [
        {
            id: "q-7-1",
            text: "Melyik blokk fut le, ha hiba történik a `try` blokkban?",
            options: [
                { id: "opt1", text: "else" },
                { id: "opt2", text: "finally" },
                { id: "opt3", text: "except" },
                { id: "opt4", text: "catch" },
            ],
            correctOptionId: "opt3",
            explanation: "Az `except` blokk feladata, hogy elkapja és kezelje a `try` blokkban keletkezett kivételeket."
        },
        {
            id: "q-7-2",
            text: "Melyik blokk fut le mindenképpen, függetlenül attól, hogy volt-e hiba?",
            options: [
                { id: "opt1", text: "else" },
                { id: "opt2", text: "finally" },
                { id: "opt3", text: "except" },
                { id: "opt4", text: "always" },
            ],
            correctOptionId: "opt2",
            explanation: "A `finally` blokk garantáltan lefut, ezért használjuk erőforrások (pl. fájlok) felszabadítására."
        },
        {
            id: "q-7-3",
            text: "Mikor fut le az `else` blokk egy `try-except` szerkezetben?",
            options: [
                { id: "opt1", text: "Mindig." },
                { id: "opt2", text: "Soha." },
                { id: "opt3", text: "Csak akkor, ha hiba történt a `try` blokkban." },
                { id: "opt4", text: "Csak akkor, ha nem történt hiba a `try` blokkban." },
            ],
            correctOptionId: "opt4",
            explanation: "Az `else` ág akkor hasznos, ha egy kódrészletet csak sikeres `try` végrehajtás esetén szeretnénk futtatni."
        }
    ]
  },
  {
    id: "module-8",
    title: "8. Fájlkezelés",
    description: "Tanuld meg, hogyan olvass és írj fájlokat Python segítségével.",
    lessons: [
        {
            id: "lesson-8-1",
            title: "Fájlok Olvasása",
            content: [
                {
                    type: "paragraph",
                    text: "A fájlok olvasása az `open()` függvénnyel kezdődik. A legjobb gyakorlat a `with` utasítás használata, mert az automatikusan és biztonságosan bezárja a fájlt, miután végeztünk vele, még hiba esetén is."
                },
                {
                    type: "paragraph",
                    text: "Az `open()` függvénynek két fontos paramétere van: az első a fájl neve (elérési úttal), a második a megnyitás módja. Olvasásra az `'r'` (read) módot használjuk. Fontos megadni a karakterkódolást is (`encoding='utf-8'`), hogy az ékezetes betűk helyesen jelenjenek meg."
                },
                {
                    type: "code",
                    code: `# Feltételezzük, hogy létezik egy 'vers.txt' a következő tartalommal:\n# Az égen hold ragyog,\n# A földön béke honol.\n\n# A 'with' blokk végén a fájl automatikusan bezáródik.\nwith open('vers.txt', 'r', encoding='utf-8') as f:\n    tartalom = f.read() # Az egész fájl beolvasása egyetlen string-be\n    print("--- Teljes tartalom ---")\n    print(tartalom)\n\nwith open('vers.txt', 'r', encoding='utf-8') as f:\n    sorok = f.readlines() # A fájl sorainak beolvasása egy listába\n    print("--- Sorok listája ---")\n    print(sorok)\n\nwith open('vers.txt', 'r', encoding='utf-8') as f:\n    print("--- Soronkénti olvasás ---")\n    for sor in f: # Soronkénti olvasás, ez a leghatékonyabb nagy fájloknál\n        print(sor.strip()) # A .strip() eltávolítja a felesleges szóközöket és sortöréseket a sor elejéről/végéről`
                }
            ]
        },
        {
            id: "lesson-8-2",
            title: "Fájlok Írása",
            content: [
                {
                    type: "paragraph",
                    text: "A fájlok írásához is az `open()` függvényt használjuk, de más módokkal."
                },
                {
                    type: "paragraph",
                    text: "A `'w'` (write) mód **felülírja a fájl teljes tartalmát**. Ha a fájl nem létezik, létrehozza. Ezzel óvatosan kell bánni, mert a korábbi tartalom elvész!"
                },
                {
                    type: "paragraph",
                    text: "Az `'a'` (append) mód a fájl **végéhez fűz hozzá** új tartalmat, a meglévőt érintetlenül hagyva. Ha a fájl nem létezik, szintén létrehozza."
                },
                {
                    type: "code",
                    code: `# Fájl írása ('w' módban) - Vigyázat, ez törli a naplo.txt korábbi tartalmát!\nwith open('naplo.txt', 'w', encoding='utf-8') as f:\n    f.write("Ez az első bejegyzés.\\n") # A \\n sortörést jelent\n    f.write("Ez a második sor.\\n")\n\n# Hozzáfűzés a fájlhoz ('a' módban)\nwith open('naplo.txt', 'a', encoding='utf-8') as f:\n    f.write("Ez egy újabb bejegyzés a fájl végén.\\n")`
                }
            ]
        }
    ],
    quiz: [
        {
            id: "q-8-1",
            text: "Miért ajánlott a `with open(...)` szerkezet használata?",
            options: [
                { id: "opt1", text: "Mert gyorsabbá teszi a fájl olvasását." },
                { id: "opt2", text: "Mert automatikusan kezeli a hibákat." },
                { id: "opt3", text: "Mert automatikusan bezárja a fájlt, még hiba esetén is." },
                { id: "opt4", text: "Mert csak ezzel lehet fájlokat írni." },
            ],
            correctOptionId: "opt3",
            explanation: "A `with` utasítás biztosítja, hogy a fájl erőforrás mindig felszabaduljon (a fájl bezáródjon), miután a blokk végére értünk, még akkor is, ha hiba történt."
        },
        {
            id: "q-8-2",
            text: "Mi a különbség a 'w' és 'a' mód között fájl megnyitásakor?",
            options: [
                { id: "opt1", text: "Nincs különbség." },
                { id: "opt2", text: "A 'w' olvasásra, az 'a' írásra való." },
                { id: "opt3", text: "A 'w' felülírja a fájlt, az 'a' a végéhez fűz." },
                { id: "opt4", text: "A 'w' a fájl elejére ír, az 'a' a végére." },
            ],
            correctOptionId: "opt3",
            explanation: "A 'w' (write) mód felülírja a fájl meglévő tartalmát (vagy létrehozza, ha nem létezik), míg az 'a' (append) mód a fájl végéhez adja hozzá az új tartalmat."
        }
    ]
  },
  {
    id: "module-9",
    title: "9. OOP Alapok",
    description: "Ismerkedj meg az Objektum-orientált Programozás alapjaival Pythonban.",
    lessons: [
      {
        id: "lesson-9-1",
        title: "Osztályok és Objektumok",
        content: [
            {
                type: "paragraph",
                text: "Az objektum-orientált programozás (OOP) egy programozási paradigma, ami a valós világot próbálja modellezni objektumok segítségével. Az **osztály (class)** egy tervrajz objektumok létrehozásához. Az **objektumok (object/instance)** az osztály konkrét példányai. Az osztályok tulajdonságokat (attributes, adatok) és metódusokat (methods, viselkedések) foglalnak magukba."
            },
            {
                type: "code",
                code: `# Egy egyszerű 'Kutya' osztály definiálása a "class" kulcsszóval\nclass Kutya:\n    # Az inicializáló metódus (konstruktor), ami lefut, amikor létrehozunk egy objektumot\n    # A 'self' magára az objektumra utal, 'nev' és 'kor' pedig a kívülről kapott adatok\n    def __init__(self, nev, kor):\n        self.nev = nev # 'nev' tulajdonság beállítása\n        self.kor = kor   # 'kor' tulajdonság beállítása\n\n    # Egy metódus (az objektum viselkedése)\n    def ugat(self):\n        print(f"{self.nev} mondja: Vau!")\n\n# --- Objektumok létrehozása (Példányosítás) ---\n# Az osztály alapján létrehozunk két konkrét kutya objektumot\nkutyus1 = Kutya("Bálint", 5)\nkutyus2 = Kutya("Laura", 2)\n\n# Tulajdonságok elérése a pont (.) operátorral\nprint(f"Az első kutya neve: {kutyus1.nev}")\nprint(f"A második kutya kora: {kutyus2.kor} év")\n\n# Metódus hívása\nkutyus1.ugat()\nkutyus2.ugat()`
            }
        ]
      },
      {
        id: "lesson-9-2",
        title: "Az `__init__` és a `self`",
        content: [
          {
            type: "paragraph",
            text: "Az `__init__()` egy speciális metódus, az úgynevezett **konstruktor**. Mindig automatikusan lefut, amikor létrehozol egy új objektumot az osztályból. Az a feladata, hogy beállítsa az objektum kezdeti állapotát (a tulajdonságait)."
          },
          {
            type: "paragraph",
            text: "A `self` egy másik speciális kulcsszó. Az osztály metódusainak **mindig az első paramétere** a `self`. Ez magára az objektumra hivatkozik, amelyiken a metódust meghívták. A `self` segítségével érhetjük el az objektum saját tulajdonságait és metódusait (pl. `self.nev`). A `self` nevet konvenció szerint használjuk, de technikailag bármi lehetne."
          },
          {
            type: "code",
            code: `class Auto:\n    # A konstruktor. Amikor azt írjuk Auto("Trabant", 20), ez a metódus fut le.\n    def __init__(self, marka, sebesseg=0):\n        # A 'self' segítségével az objektumhoz rendeljük a paramétereket\n        self.marka = marka\n        self.sebesseg = sebesseg\n    \n    def gyorsit(self, ertek):\n        # A self.sebesseg az objektum saját sebesség tulajdonsága\n        self.sebesseg += ertek\n        print(f"A(z) {self.marka} gyorsított, új sebessége: {self.sebesseg} km/h")\n        \n    def lassit(self, ertek):\n        self.sebesseg -= ertek\n        print(f"A(z) {self.marka} lassított, új sebessége: {self.sebesseg} km/h")\n\ntrabant = Auto("Trabant", 20)\ntrabant.gyorsit(10)`
          }
        ]
      }
    ],
    quiz: [
       {
        id: "q-9-1",
        text: "Mi az osztály (class) szerepe az OOP-ban?",
        options: [
          { id: "opt1", text: "Egy konkrét, létező dolgot reprezentál." },
          { id: "opt2", text: "Egy tervrajz vagy sablon objektumok létrehozásához." },
          { id: "opt3", text: "Egy függvény, ami mindig visszaad egy értéket." },
          { id: "opt4", text: "Egy speciális típusú változó." },
        ],
        correctOptionId: "opt2",
        explanation: "Az osztály egy tervrajz, amely definiálja a tulajdonságokat és viselkedéseket, amivel a belőle létrehozott objektumok rendelkezni fognak."
      },
      {
        id: "q-9-2",
        text: "Melyik speciális metódus fut le automatikusan egy osztály példányosításakor?",
        options: [
          { id: "opt1", text: "__main__" },
          { id: "opt2", text: "__start__" },
          { id: "opt3", text: "__init__" },
          { id: "opt4", text: "__create__" },
        ],
        correctOptionId: "opt3",
        explanation: "Az `__init__` metódus, más néven konstruktor, felelős az objektum kezdeti állapotának beállításáért a létrehozásakor."
      }
    ]
  },
  {
    id: "module-10",
    title: "10. OOP Öröklődés",
    description: "Tanuld meg, hogyan hozhatsz létre osztályhierarchiákat.",
    lessons: [
        {
            id: "lesson-10-1",
            title: "Öröklődés Alapjai",
            content: [
                {
                    type: "paragraph",
                    text: "Az öröklődés lehetővé teszi, hogy egy új osztály (leszármazott, child class) örökölje egy meglévő osztály (szülő, parent class) tulajdonságait és metódusait. Ez elősegíti a kód újrafelhasználását és egy 'is-a' (egyfajta) kapcsolatot hoz létre az osztályok között (pl. egy Kutya egyfajta Állat)."
                },
                {
                    type: "paragraph",
                    text: "A leszármazott osztály létrehozásakor a neve után, zárójelben adjuk meg a szülőosztály nevét."
                },
                {
                    type: "code",
                    code: `class Allat: # Szülőosztály\n    def __init__(self, nev):\n        self.nev = nev\n    \n    def eszik(self):\n        print(f"{self.nev} eszik.")\n\n# A zárójelben adjuk meg, hogy a Kutya az Allat osztálytól örököljön\nclass Kutya(Allat): # Leszármazott osztály\n    def ugat(self):\n        print("Vau!")\n\n# A Kutya objektumnak van 'nev' tulajdonsága és 'eszik' metódusa, mert örökölte.\nkutyus = Kutya("Bálint")\nkutyus.eszik() # Örökölt metódus az Allat osztályból\nkutyus.ugat() # Saját metódus`
                }
            ]
        },
        {
            id: "lesson-10-2",
            title: "Metódusok Felülírása és a Super()",
            content: [
                {
                    type: "paragraph",
                    text: "A leszármazott osztályokban felülírhatjuk (override) a szülőosztály metódusait, hogy azok specifikusan viselkedjenek. A `super()` függvénnyel hivatkozhatunk a szülőosztály metódusára, ami lehetővé teszi, hogy kiegészítsük, ne pedig teljesen lecseréljük a szülő viselkedését."
                },
                {
                    type: "code",
                    code: `class Allat:\n    def __init__(self, nev):\n        self.nev = nev\n    def hangot_ad(self):\n        print("Az állat hangot ad.")\n\nclass Madar(Allat):\n    def __init__(self, nev, szarnyfesztav):\n        # A szülő __init__ metódusának hívása, hogy beállítsa a 'nev'-et. Ez fontos!\n        super().__init__(nev)\n        self.szarnyfesztav = szarnyfesztav\n\n    # Felülírjuk a szülő hangot_ad metódusát\n    def hangot_ad(self):\n        # Opcionálisan meghívhatjuk a szülő eredeti metódusát is\n        super().hangot_ad()\n        # Majd hozzáadjuk a saját logikánkat\n        print(f"{self.nev} csiripel.")\n\npityu = Madar("Pityu", 20)\npityu.hangot_ad()`
                }
            ]
        }
    ],
    quiz: [
        {
            id: "q-10-1",
            text: "Mit jelent az öröklődés az OOP-ban?",
            options: [
                { id: "opt1", text: "Egy osztály több objektumának létrehozását." },
                { id: "opt2", text: "Egy osztály tulajdonságainak és metódusainak átadását egy másik osztálynak." },
                { id: "opt3", text: "Objektumok elrejtését más objektumok elől." },
                { id: "opt4", text: "Függvények osztályokba szervezését." },
            ],
            correctOptionId: "opt2",
            explanation: "Az öröklődés az OOP egyik alappillére, amely lehetővé teszi a kód újrafelhasználását azáltal, hogy egy leszármazott osztály örökli a szülőosztály viselkedését."
        },
        {
            id: "q-10-2",
            text: "Mire használjuk a `super()` függvényt?",
            options: [
                { id: "opt1", text: "Egy szuper-gyors metódus létrehozására." },
                { id: "opt2", text: "Egy metódus felülírására." },
                { id: "opt3", text: "A szülőosztály metódusainak és konstruktorának elérésére." },
                { id: "opt4", text: "A program leállítására." },
            ],
            correctOptionId: "opt3",
            explanation: "A `super()` kulcsfontosságú az öröklődésben, mert lehetővé teszi, hogy a leszármazott osztályból hivatkozzunk és meghívjuk a szülőosztály implementációit."
        }
    ]
  },
  {
    id: "module-11",
    title: "11. Haladó Témakörök I.",
    description: "Ismerkedj meg haladóbb Python koncepciókkal.",
    lessons: [
        {
            id: "lesson-11-1",
            title: "List Comprehensions",
            content: [
                {
                    type: "paragraph",
                    text: "A 'list comprehensions' egy elegáns és tömör módja a listák létrehozásának. Gyakran egy `for` ciklus helyettesítésére használják, olvashatóbbá és gyakran gyorsabbá téve a kódot."
                },
                {
                    type: "code",
                    code: `# Hagyományos módszer egy lista létrehozására\nnegyzetek = []\nfor x in range(10):\n    negyzetek.append(x**2)\nprint(negyzetek)\n\n# Ugyanez list comprehensionnel\n# [kifejezés for elem in lista]\nnegyzetek_lc = [x**2 for x in range(10)]\nprint(negyzetek_lc)`
                },
                {
                    type: "paragraph",
                    text: "Feltételeket is adhatunk hozzá:"
                },
                {
                    type: "code",
                    code: `# Hagyományos módszer\nparos_negyzetek = []\nfor x in range(10):\n    if x % 2 == 0:\n        paros_negyzetek.append(x**2)\nprint(paros_negyzetek)\n\n# Ugyanez list comprehensionnel\n# [kifejezés for elem in lista if feltétel]\nparos_negyzetek_lc = [x**2 for x in range(10) if x % 2 == 0]\nprint(paros_negyzetek_lc)`
                }
            ]
        },
        {
            id: "lesson-11-2",
            title: "Lambda Függvények",
            content: [
                {
                    type: "paragraph",
                    text: "A lambda függvény egy kicsi, névtelen (név nélküli) függvény. Bármennyi argumentuma lehet, de csak egyetlen kifejezést tartalmazhat, aminek az értékével visszatér. Ideálisak rövid, egyszer használatos műveletekhez."
                },
                {
                    type: "code",
                    code: `# Hagyományos függvénydefiníció\ndef duplaz(x):\n    return x * 2\n\n# Ugyanez lambda függvénnyel\n# lambda argumentumok: kifejezés\nduplaz_lambda = lambda x: x * 2\n\nprint(duplaz(5))        # 10\nprint(duplaz_lambda(5)) # 10\n\n# Több argumentummal\nosszead_lambda = lambda a, b: a + b\nprint(osszead_lambda(3, 4)) # 7`
                },
                {
                    type: "paragraph",
                    text: "Gyakran használják olyan helyeken, ahol egy egyszerű, egyszer használatos függvényre van szükség, például a `map()`, `filter()` vagy `sorted()` függvények argumentumaként."
                }
            ]
        },
         {
            id: "lesson-11-3",
            title: "Map és Filter",
            content: [
                {
                    type: "paragraph",
                    text: "Ezek a funkcionális programozásból ismert függvények, amelyekkel elegánsan dolgozhatunk fel adatsorozatokat, gyakran lambda függvényekkel kombinálva."
                },
                {
                    type: "paragraph",
                    text: "`map(függvény, lista)`: alkalmazza a `függvény`-t a `lista` minden elemére, és visszaad egy map objektumot az eredményekkel (amit általában listává alakítunk)."
                },
                {
                    type: "paragraph",
                    text: "`filter(függvény, lista)`: visszaad egy filter objektumot a `lista` azon elemeivel, amelyekre a `függvény` igazat ad vissza."
                },
                {
                    type: "code",
                    code: `szamok = [1, 2, 3, 4, 5]\n\n# Map: duplázzuk meg minden elemet\nduplazottak = list(map(lambda x: x * 2, szamok))\nprint(duplazottak) # [2, 4, 6, 8, 10]\n\n# Filter: tartsuk meg csak a páros számokat\nparosak = list(filter(lambda x: x % 2 == 0, szamok))\nprint(parosak) # [2, 4]`
                }
            ]
        }
    ],
    quiz: [
        {
            id: "q-11-1",
            text: "Mire való a 'list comprehension'?",
            options: [
                { id: "opt1", text: "Listák hosszának megértésére." },
                { id: "opt2", text: "Listák tömör, deklaratív létrehozására." },
                { id: "opt3", text: "Listák elemeinek törlésére." },
                { id: "opt4", text: "Listák rendezésére." },
            ],
            correctOptionId: "opt2",
            explanation: "A 'list comprehension' egy Python-specifikus, nagyon hatékony és olvasható szintaxis új listák létrehozására meglévő iterálható adatokból."
        },
        {
            id: "q-11-2",
            text: "Mi a lambda függvény fő korlátja?",
            options: [
                { id: "opt1", text: "Nem lehetnek argumentumai." },
                { id: "opt2", text: "Csak egyetlen kifejezést tartalmazhat." },
                { id: "opt3", text: "Nem adhat vissza értéket." },
                { id: "opt4", text: "Csak számokkal működik." },
            ],
            correctOptionId: "opt2",
            explanation: "A lambda függvények definíció szerint egyetlen kifejezésre korlátozódnak, ami egyben a visszatérési értékük is. Összetettebb logikához hagyományos `def` függvényt kell használni."
        },
        {
            id: "q-11-3",
            text: "Mire használható a `map()` függvény?",
            options: [
                { id: "opt1", text: "Egy lista elemeinek szűrésére egy feltétel alapján." },
                { id: "opt2", text: "Egy művelet végrehajtására egy lista minden egyes elemén." },
                { id: "opt3", text: "Egy lista elemeinek egyetlen értékké redukálására." },
                { id: "opt4", text: "Egy térkép megjelenítésére." },
            ],
            correctOptionId: "opt2",
            explanation: "A `map()` függvény egy függvényt és egy iterálható adatsort (pl. listát) vár, és végrehajtja a függvényt az adatsor minden elemén."
        }
    ]
  },
  {
    id: "module-12",
    title: "12. Haladó Témakörök II.",
    description: "Még mélyebb betekintés a Python világába.",
    lessons: [
       
        {
            id: "lesson-12-1",
            title: "Dekorátorok",
            content: [
                {
                    type: "paragraph",
                    text: "A dekorátorok egy nagyon erős Python-eszköz. Lényegében olyan függvények, amelyek egy másik függvényt módosítanak vagy bővítenek ki anélkül, hogy annak a kódját véglegesen megváltoztatnák. A `@` szimbólummal használjuk őket."
                },
                {
                  type: "paragraph",
                  text: "Gyakori felhasználási területük például a naplózás (logging), a futási idő mérése vagy a hozzáférés-szabályozás (pl. bejelentkezés ellenőrzése)."
                },
                {
                    type: "code",
                    code: `# Ez egy egyszerű dekorátor, ami kiír valamit a függvény hívása előtt és után\ndef egyszerű_dekorator(original_fgv):\n    def wrapper_fgv():\n        print("A wrapper futott az eredeti függvény előtt.")\n        original_fgv() # Itt hívódik meg az eredeti függvény\n        print("A wrapper futott az eredeti függvény után.")\n    return wrapper_fgv # A dekorátor a belső 'wrapper' függvénnyel tér vissza\n\n# A '@' jellel alkalmazzuk a dekorátort a 'koszon' függvényre\n@egyszerű_dekorator\ndef koszon():\n    print("Szia!")\n\n# Amikor a koszon()-t hívjuk, valójában a wrapper_fgv() fut le\nkoszon()\n# Kimenet:\n# A wrapper futott az eredeti függvény előtt.\n# Szia!\n# A wrapper futott az eredeti függvény után.`
                }
            ]
        },
        {
            id: "lesson-12-2",
            title: "Generátorok",
            content: [
              {
                type: "paragraph",
                text: "A generátorok speciális függvények, amelyek lehetővé teszik, hogy iterálható adatsorozatot hozzunk létre anélkül, hogy a teljes sorozatot egyszerre a memóriában kellene tárolnunk. Ez különösen nagy adathalmazok esetén hasznos. A `return` kulcsszó helyett a `yield` kulcsszót használják."
              },
              {
                type: "paragraph",
                text: "Minden alkalommal, amikor a generátor a `yield`-hez ér, 'szünetelteti' a futását, visszaadja az értéket, és megjegyzi az állapotát. A következő híváskor onnan folytatja, ahol abbahagyta."
              },
              {
                type: "code",
                code: `def szam_generator(n):\n    print("Generátor indítása")\n    szam = 0\n    while szam < n:\n        yield szam\n        szam += 1\n    print("Generátor befejezése")\n\n# A generátor objektum létrehozása még nem futtatja a kódot\ngen = szam_generator(3) \n\n# A next() hívás futtatja a kódot a következő yield-ig\nprint(next(gen)) # Kimenet: Generátor indítása, 0\nprint(next(gen)) # Kimenet: 1\nprint(next(gen)) # Kimenet: 2\n# A következő hívás StopIteration hibát dobna, mert a generátor végére értünk.\n\n# Generátorokat 'for' ciklussal is bejárhatunk\nfor ertek in szam_generator(4):\n    print(ertek)`
              }
            ]
        }
    ],
    quiz: [
        {
            id: "q-12-1",
            text: "Mi a dekorátorok szerepe a Pythonban?",
            options: [
                { id: "opt1", text: "Szövegek díszítésére szolgálnak." },
                { id: "opt2", text: "Lehetővé teszik egy függvény működésének módosítását vagy kiterjesztését anélkül, hogy a forráskódját megváltoztatnánk." },
                { id: "opt3", text: "Adatbázis-rekordok létrehozására használják." },
                { id: "opt4", text: "Hibák elkapására szolgáló speciális blokkok." },
            ],
            correctOptionId: "opt2",
            explanation: "A dekorátorok egy haladó koncepció, amely a 'metaprogramozás' része. Lehetővé teszik, hogy 'becsomagoljunk' egy függvényt, és extra logikát adjunk hozzá annak végrehajtása előtt vagy után."
        },
        {
            id: "q-12-2",
            text: "Melyik kulcsszó tesz egy függvényt generátorrá?",
            options: [
                { id: "opt1", text: "return" },
                { id: "opt2", text: "generate" },
                { id: "opt3", text: "yield" },
                { id: "opt4", text: "next" },
            ],
            correctOptionId: "opt3",
            explanation: "A `yield` kulcsszó használatával a függvény generátorrá válik, ami értékeket ad vissza anélkül, hogy a teljes futását befejezné."
        }
    ]
  }]
};
