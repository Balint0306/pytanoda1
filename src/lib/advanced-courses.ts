import { type Course } from "./python-basics";

export const advancedPythonCourse: Course = {
    id: "advanced-python",
    title: "Haladó Python",
    description: "Merülj el a Python haladóbb témaköreiben a webfejlesztéstől az adatanalízisig.",
    modules: [
        {
            "id": "module-13",
            "title": "13. Webfejlesztés Flask-kel",
            "description": "Tanuld meg, hogyan készíts egyszerű webes API-kat a Flask keretrendszerrel.",
            "lessons": [
            {
                "id": "lesson-13-1",
                "title": "Bevezetés a Flask-be",
                "content": [
                {
                    "type": "paragraph",
                    "text": "A Flask egy Pythonra írt mikro-webkeretrendszer. 'Mikro' keretrendszernek nevezik, mert nem igényel különleges eszközöket vagy könyvtárakat a működéshez, és egy nagyon egyszerű, de bővíthető maggal rendelkezik. Tökéletes választás egyszerű API-k és kisebb webalkalmazások készítéséhez."
                },
                {
                    "type": "code",
                    "code": "# Flask importálása és egy alkalmazás létrehozása\nfrom flask import Flask\n\napp = Flask(__name__)\n\n# Egy 'útvonal' (route) definiálása\n# Ez határozza meg, hogy mi történjen, ha valaki a / címet kéri le\n@app.route('/')\ndef hello_world():\n    return 'Helló, Világ!'"
                }
                ]
            },
            {
                "id": "lesson-13-2",
                "title": "Útvonalak és JSON válaszok",
                "content": [
                {
                    "type": "paragraph",
                    "text": "Az útvonalak (routes) a webalkalmazásod különböző URL-jei. A Flask a `@app.route()` dekorátorral definiálja őket. Gyakran nem sima szöveget, hanem strukturált adatot, például JSON-t szeretnénk visszadni, amit a weboldalak könnyen fel tudnak dolgozni. Ehhez a `jsonify` függvényt használhatjuk."
                },
                {
                    "type": "code",
                    "code": "from flask import Flask, jsonify\n\napp = Flask(__name__)\n\n@app.route('/')\ndef home():\n    return 'Ez a főoldal.'\n\n# API végpont, ami JSON adatot ad vissza\n@app.route('/api/adatok')\ndef get_data():\n    # Egy Python szótárat készítünk\n    adatok = {\n        'nev': 'Laura',\n        'eletkor': 28,\n        'szakma': 'Fejlesztő'\n    }\n    # A jsonify átalakítja a szótárat JSON formátumra\n    return jsonify(adatok)"
                }
                ]
            }
            ],
            "quiz": [
            {
                "id": "q-13-1",
                "text": "Melyik dekorátorral definiálunk egy új útvonalat (route) a Flask-ben?",
                "options": [
                { "id": "opt1", "text": "@app.url()" },
                { "id": "opt2", "text": "@app.path()" },
                { "id": "opt3", "text": "@app.route()" },
                { "id": "opt4", "text": "@app.endpoint()" }
                ],
                "correctOptionId": "opt3",
                "explanation": "A `@app.route('/utvonal')` dekorátor köti össze az URL-t az azt kezelő Python függvénnyel a Flask alkalmazásban."
            },
            {
                "id": "q-13-2",
                "text": "Melyik Flask függvényt használjuk Python szótárak JSON formátumba alakítására?",
                "options": [
                { "id": "opt1", "text": "to_json()" },
                { "id": "opt2", "text": "json.dumps()" },
                { "id": "opt3", "text": "jsonify()" },
                { "id": "opt4", "text": "make_json()" }
                ],
                "correctOptionId": "opt3",
                "explanation": "A `jsonify` egy Flask specifikus függvény, ami egy Python szótárat JSON válasszá alakít a megfelelő HTTP fejlécekkel együtt."
            }
            ]
        },
        {
            "id": "module-14",
            "title": "14. Adatanalízis Pandas-szal",
            "description": "Ismerkedj meg az adatok feldolgozásával a Pandas könyvtár segítségével.",
            "lessons": [
            {
                "id": "lesson-14-1",
                "title": "Pandas Series és DataFrame",
                "content": [
                {
                    "type": "paragraph",
                    "text": "A Pandas a legnépszerűbb Python könyvtár adatelemzéshez. Két fő adatszerkezete van: a `Series` (egy dimenziós, címkézett tömb) és a `DataFrame` (két dimenziós, táblázatszerű adatszerkezet, oszlopokkal és sorokkal)."
                },
                {
                    "type": "code",
                    "code": "import pandas as pd\n\n# Series létrehozása egy listából\ns = pd.Series([1, 3, 5, 7, 9])\nprint(s)\n\n# DataFrame létrehozása egy szótárból\nadatok = {'Ország': ['Magyarország', 'Németország', 'Franciaország'],\n          'Népesség': [9.7, 83.2, 65.3]}\ndf = pd.DataFrame(adatok)\nprint(df)"
                }
                ]
            },
            {
                "id": "lesson-14-2",
                "title": "Adatok Beolvasása és Alapműveletek",
                "content": [
                {
                    "type": "paragraph",
                    "text": "A Pandas képes adatokat beolvasni különböző forrásokból, például CSV fájlokból. A `read_csv()` függvénnyel könnyedén beolvashatunk egy CSV-t DataFrame-be. A `.head()` metódus megmutatja az első néhány sort, az `.describe()` pedig statisztikai összefoglalót ad a numerikus oszlopokról."
                },
                {
                    "type": "code",
                    "code": "import pandas as pd\n\n# Hozzunk létre egy DataFrame-et a példa kedvéért\ndata = {'Név': ['Bálint', 'Laura', 'Gábor', 'Anna'],\n        'Kor': [28, 34, 29, 42],\n        'Pontszám': [88, 92, 95, 85]}\ndf = pd.DataFrame(data)\n\n# Első két sor megjelenítése\nprint(df.head(2))\n\n# Adott oszlop kiválasztása\nprint(df['Név'])\n\n# Sorok szűrése feltétel alapján (csak a 30 év felettiek)\nprint(df[df['Kor'] > 30])"
                }
                ]
            }
            ],
            "quiz": [
            {
                "id": "q-14-1",
                "text": "Mi a Pandas két alapvető adatszerkezete?",
                "options": [
                { "id": "opt1", "text": "List és Dictionary" },
                { "id": "opt2", "text": "Array és Matrix" },
                { "id": "opt3", "text": "Series és DataFrame" },
                { "id": "opt4", "text": "Table és Column" }
                ],
                "correctOptionId": "opt3",
                "explanation": "A Pandas az egydimenziós `Series` és a kétdimenziós, táblázatos `DataFrame` adatszerkezetekre épül."
            },
            {
                "id": "q-14-2",
                "text": "Melyik metódussal nézhetjük meg egy DataFrame első néhány sorát?",
                "options": [
                { "id": "opt1", "text": ".show()" },
                { "id": "opt2", "text": ".head()" },
                { "id": "opt3", "text": ".top()" },
                { "id": "opt4", "text": ".first()" }
                ],
                "correctOptionId": "opt2",
                "explanation": "A `.head()` metódus alapértelmezetten az első 5 sort adja vissza egy DataFrame-ből, ami gyors betekintést nyújt az adatokba."
            }
            ]
        },
        {
            "id": "module-15",
            "title": "15. Web Scraping",
            "description": "Tanulj meg adatokat kinyerni weboldalakról a Requests és Beautiful Soup könyvtárakkal.",
            "lessons": [
            {
                "id": "lesson-15-1",
                "title": "Weboldalak Letöltése (Requests)",
                "content": [
                {
                    "type": "paragraph",
                    "text": "A web scraping első lépése a weboldal HTML tartalmának letöltése. Erre a `requests` könyvtár a legalkalmasabb. A `requests.get()` függvény egy HTTP GET kérést küld a megadott URL-re, és a válaszobjektum `.text` attribútumában tárolja a HTML forráskódot."
                },
                {
                    "type": "code",
                    "code": "import requests\n\n# A requests.get() letölti a weboldal tartalmát\n# A Pyodide környezet korlátozásai miatt itt egy példa URL-t használunk\n# Valós környezetben bármilyen URL működne\nurl = 'https://httpbin.org/html'\nresponse = requests.get(url)\n\n# A .status_code mutatja a HTTP válasz kódját (200 a sikeres)\nprint(f\"Státuszkód: {response.status_code}\")\n\n# A .text attribútum tartalmazza a HTML-t\nprint(response.text)"
                }
                ]
            },
            {
                "id": "lesson-15-2",
                "title": "HTML Feldolgozása (Beautiful Soup)",
                "content": [
                {
                    "type": "paragraph",
                    "text": "Miután letöltöttük a HTML-t, szükségünk van egy eszközre, ami segít 'értelmezni' azt és kinyerni belőle a számunkra fontos információkat. A `BeautifulSoup` könyvtár pont erre való. Képes a nyers HTML szöveget egy feldolgozható Python objektummá alakítani, amiben könnyen navigálhatunk."
                },
                {
                    "type": "code",
                    "code": "from bs4 import BeautifulSoup\nimport requests\n\nurl = 'https://httpbin.org/html'\nresponse = requests.get(url)\nhtml_szoveg = response.text\n\n# BeautifulSoup objektum létrehozása\nsoup = BeautifulSoup(html_szoveg, 'html.parser')\n\n# Információ kinyerése, pl. a 'h1' tag tartalma\nheading = soup.find('h1')\nprint(heading.text) # Kiírja a H1-es címsor szövegét"
                }
                ]
            }
            ],
            "quiz": [
            {
                "id": "q-15-1",
                "text": "Melyik könyvtárat használjuk leggyakrabban weboldalak HTML tartalmának letöltésére?",
                "options": [
                { "id": "opt1", "text": "urllib" },
                { "id": "opt2", "text": "requests" },
                { "id": "opt3", "text": "http_client" },
                { "id": "opt4", "text": "webloader" }
                ],
                "correctOptionId": "opt2",
                "explanation": "A `requests` könyvtár egy egyszerű és felhasználóbarát API-t biztosít HTTP kérések küldésére, így ideális weboldalak letöltéséhez."
            },
            {
                "id": "q-15-2",
                "text": "Mire való a BeautifulSoup könyvtár?",
                "options": [
                { "id": "opt1", "text": "Weboldalak letöltésére." },
                { "id": "opt2", "text": "HTML és XML dokumentumok feldolgozására és adatok kinyerésére." },
                { "id": "opt3", "text": "Gyönyörű levesek receptjeinek tárolására." },
                { "id": "opt4", "text": "CSS stílusok elemzésére." }
                ],
                "correctOptionId": "opt2",
                "explanation": "A BeautifulSoup a letöltött nyers HTML-t egy navigálható fa-struktúrává alakítja, ami nagyban megkönnyíti a kívánt adatok (pl. címek, linkek, táblázatok) kinyerését."
            }
            ]
        },
        {
            "id": "module-16",
            "title": "16. Képfeldolgozás Pillow-val",
            "description": "Tanulj meg képeket manipulálni a Pillow (PIL Fork) könyvtárral.",
            "lessons": [
            {
                "id": "lesson-16-1",
                "title": "Képek Megnyitása és Mentése",
                "content": [
                {
                    "type": "paragraph",
                    "text": "A Pillow (a PIL, azaz a Python Imaging Library forkja) a legnépszerűbb könyvtár képek feldolgozására Pythonban. Lehetővé teszi képek megnyitását, manipulálását és mentését számos formátumban. A `Image.open()` függvénnyel nyithatunk meg egy képet."
                },
                {
                    "type": "code",
                    "code": "# A webes környezet miatt itt egy kicsit másképp kell a képet betölteni\nfrom PIL import Image\nimport requests\nfrom io import BytesIO\n\n# URL-ről töltünk be egy képet\nurl = 'https://picsum.photos/seed/pylearn/200/300'\nresponse = requests.get(url)\nimg = Image.open(BytesIO(response.content))\n\n# Kép alapvető tulajdonságainak kiíratása\nprint(f\"Formátum: {img.format}, Méret: {img.size}, Mód: {img.mode}\")\n\n# A kép megjelenítése a Pyodide környezetben általában nem közvetlen,\n# de a feldolgozott képet elmenthetjük és letölthetjük."
                }
                ]
            },
            {
                "id": "lesson-16-2",
                "title": "Alapvető Képműveletek",
                "content": [
                {
                    "type": "paragraph",
                    "text": "A Pillow segítségével könnyedén végezhetünk alapvető képműveleteket, mint például átméretezés, forgatás, vágás vagy szürkeárnyalatossá alakítás."
                },
                {
                    "type": "code",
                    "code": "from PIL import Image, ImageFilter\nimport requests\nfrom io import BytesIO\n\nurl = 'https://picsum.photos/seed/pylearn2/300/200'\nresponse = requests.get(url)\nimg = Image.open(BytesIO(response.content))\n\n# Átméretezés\nresized_img = img.resize((100, 100))\n\n# Forgatás 90 fokkal\nrotated_img = img.rotate(90)\n\n# Szürkeárnyalatossá alakítás\ngrayscale_img = img.convert('L')\n\n# A Pillow sokféle beépített szűrővel is rendelkezik\nblurred_img = img.filter(ImageFilter.BLUR)\n\n# Az eredményeket elmenthetnénk a .save() metódussal\n# grayscale_img.save('szurke_kep.jpg')"
                }
                ]
            }
            ],
            "quiz": [
            {
                "id": "q-16-1",
                "text": "Melyik könyvtár a legelterjedtebb Pythonban képfeldolgozásra?",
                "options": [
                { "id": "opt1", "text": "OpenCV" },
                { "id": "opt2", "text": "Scikit-Image" },
                { "id": "opt3", "text": "Pillow (PIL Fork)" },
                { "id": "opt4", "text": "SimpleITK" }
                ],
                "correctOptionId": "opt3",
                "explanation": "Bár az OpenCV is rendkívül népszerű (főleg a számítógépes látás területén), az általános képmanipulációs feladatokra a Pillow a de facto standard Python könyvtár."
            },
            {
                "id": "q-16-2",
                "text": "Hogyan alakítunk át egy képet szürkeárnyalatossá a Pillow könyvtárral?",
                "options": [
                { "id": "opt1", "text": "img.to_grayscale()" },
                { "id": "opt2", "text": "img.convert('L')" },
                { "id": "opt3", "text": "img.mode = 'grayscale'" },
                { "id": "opt4", "text": "Image.grayscale(img)" }
                ],
                "correctOptionId": "opt2",
                "explanation": "A `.convert('L')` metódus alakítja át a képet 8-bites szürkeárnyalatos ('L' mód) formátumra."
            }
            ]
        }
    ]
};
