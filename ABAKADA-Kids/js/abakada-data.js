/**
 * abakada-data.js
 * ------------------------------------------------------------------
 * The ABAKADA alphabet dataset, embedded directly as a JS constant.
 *
 * Why both this file AND data/abakada.json?
 *   - data/abakada.json is the canonical, structured data source and
 *     is what you'd edit/extend when adding new content or wiring the
 *     app to a build step.
 *   - This JS copy lets the app run instantly when opened directly as
 *     a file (file://) — some browsers block fetch() of local JSON
 *     for security reasons. app.js tries fetch() first (for when the
 *     app is served over http/https, e.g. inside Capacitor/WebView)
 *     and silently falls back to this constant otherwise.
 * Keep the two files in sync when editing alphabet content.
 * ------------------------------------------------------------------
 */

window.ABAKADA_DATA_FALLBACK = {
  "meta": {
    "name": "ABAKADA Kids",
    "version": "1.0.0"
  },
  "letters": [
    { "id": "A",  "upper": "A",  "lower": "a",  "word": "Aso",      "wordEn": "Dog",      "icon": "aso",      "color": "#FF6B6B" },
    { "id": "B",  "upper": "B",  "lower": "b",  "word": "Bola",     "wordEn": "Ball",     "icon": "bola",     "color": "#FFA94D" },
    { "id": "K",  "upper": "K",  "lower": "k",  "word": "Kalabaw",  "wordEn": "Carabao",  "icon": "kalabaw",  "color": "#FFD43B" },
    { "id": "D",  "upper": "D",  "lower": "d",  "word": "Damit",    "wordEn": "Dress",    "icon": "damit",    "color": "#94D82D" },
    { "id": "E",  "upper": "E",  "lower": "e",  "word": "Elepante", "wordEn": "Elephant", "icon": "elepante", "color": "#38D9A9" },
    { "id": "G",  "upper": "G",  "lower": "g",  "word": "Gatas",    "wordEn": "Milk",     "icon": "gatas",    "color": "#4FD1C5" },
    { "id": "H",  "upper": "H",  "lower": "h",  "word": "Halaman",  "wordEn": "Plant",    "icon": "halaman",  "color": "#4DABF7" },
    { "id": "I",  "upper": "I",  "lower": "i",  "word": "Ibon",     "wordEn": "Bird",     "icon": "ibon",     "color": "#748FFC" },
    { "id": "L",  "upper": "L",  "lower": "l",  "word": "Leon",     "wordEn": "Lion",     "icon": "leon",     "color": "#9775FA" },
    { "id": "M",  "upper": "M",  "lower": "m",  "word": "Mansanas", "wordEn": "Apple",    "icon": "mansanas", "color": "#DA77F2" },
    { "id": "N",  "upper": "N",  "lower": "n",  "word": "Niyog",    "wordEn": "Coconut",  "icon": "niyog",    "color": "#F783AC" },
    { "id": "NG", "upper": "Ng", "lower": "ng", "word": "Ngipin",   "wordEn": "Teeth",    "icon": "ngipin",   "color": "#FF8787" },
    { "id": "O",  "upper": "O",  "lower": "o",  "word": "Orasan",   "wordEn": "Clock",    "icon": "orasan",   "color": "#FFA94D" },
    { "id": "P",  "upper": "P",  "lower": "p",  "word": "Pusa",     "wordEn": "Cat",      "icon": "pusa",     "color": "#FFC078" },
    { "id": "R",  "upper": "R",  "lower": "r",  "word": "Radyo",    "wordEn": "Radio",    "icon": "radyo",    "color": "#8CE99A" },
    { "id": "S",  "upper": "S",  "lower": "s",  "word": "Saging",   "wordEn": "Banana",   "icon": "saging",   "color": "#FFE066" },
    { "id": "T",  "upper": "T",  "lower": "t",  "word": "Tubig",    "wordEn": "Water",    "icon": "tubig",    "color": "#66D9E8" },
    { "id": "U",  "upper": "U",  "lower": "u",  "word": "Uwak",     "wordEn": "Crow",     "icon": "uwak",     "color": "#B197FC" },
    { "id": "W",  "upper": "W",  "lower": "w",  "word": "Watawat",  "wordEn": "Flag",     "icon": "watawat",  "color": "#FF922B" },
    { "id": "Y",  "upper": "Y",  "lower": "y",  "word": "Yelo",     "wordEn": "Ice",      "icon": "yelo",     "color": "#63E6BE" }
  ],
  "futureModules": [
    { "id": "numbers",    "title": "Numbers",        "status": "coming-soon" },
    { "id": "colors",     "title": "Colors",         "status": "coming-soon" },
    { "id": "shapes",     "title": "Shapes",         "status": "coming-soon" },
    { "id": "animals",    "title": "Animals",        "status": "coming-soon" },
    { "id": "fruits",     "title": "Fruits",         "status": "coming-soon" },
    { "id": "bodyParts",  "title": "Body Parts",     "status": "coming-soon" },
    { "id": "tracing",    "title": "Letter Tracing", "status": "coming-soon" },
    { "id": "stories",    "title": "Tagalog Stories","status": "coming-soon" }
  ]
};
