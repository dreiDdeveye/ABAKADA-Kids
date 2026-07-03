# ABAKADA Kids

A colorful, fully offline, mobile-first web app that teaches preschool and
kindergarten children the classic 20-letter Filipino **ABAKADA** alphabet —
built with plain HTML, CSS, and vanilla JavaScript (no frameworks).

No emoji are used anywhere. Every icon and every letter/word illustration is
a hand-crafted SVG (see `js/icons.js`), and parents/teachers can replace any
illustration with a real photo, and record their own voice for any letter or
word, right from inside the app.

## How to run it

Because it's plain HTML/CSS/JS, you can run it two ways:

1. **Double-click `index.html`** — works immediately, no install needed.
2. **Serve it locally** (recommended for the best experience, and required
   later if you wrap it with Capacitor/WebView):
   ```
   cd ABAKADA-Kids
   python3 -m http.server 8080
   ```
   then open `http://localhost:8080` in your browser.

Both ways work fully offline — no internet connection or backend required.

## Features

- **Learn ABAKADA** — swipe through all 20 letters (A, B, K, D, E, G, H, I,
  L, M, N, Ng, O, P, R, S, T, U, W, Y) with uppercase/lowercase forms, an
  example Tagalog word, illustration, and speaker buttons for pronunciation.
- **Games**
  - *Match the Picture* — pick the picture that matches a spoken word.
  - *Listen and Choose* — hear a letter sound, tap the matching letter.
  - *Bubble Pop* — pop the floating letter that matches the sound you hear.
  - *Memory Game* — flip cards to match pictures with their Tagalog words.
- **Quiz** — mixed random picture/letter questions with instant feedback,
  a running score, and stars earned at the end.
- **Progress** — tracks letters completed, stars earned, best quiz score,
  and total play time, saved locally with `localStorage`.
- **Settings → Media Manager** — record your own voice for any letter or
  word pronunciation (using the microphone), or upload your own photo for
  any word. Everything is stored locally in the browser's IndexedDB and is
  automatically used everywhere that letter/word appears — Learn, every
  game, and the Quiz.

## Project structure

```
ABAKADA-Kids/
├── index.html
├── css/
│   ├── style.css          # design tokens + layout + components
│   ├── animations.css     # all keyframes/motion
│   └── responsive.css     # mobile-first breakpoints
├── js/
│   ├── app.js              # router, home screen, settings
│   ├── abakada-data.js     # embedded alphabet dataset (file:// safe)
│   ├── icons.js            # custom SVG icon + illustration library
│   ├── lessons.js          # Learn ABAKADA screen
│   ├── games.js             # all 4 games
│   ├── quiz.js              # quiz logic
│   ├── audio.js             # playback: custom recordings, TTS, SFX
│   ├── media.js             # IndexedDB storage + mic recorder
│   ├── media-manager-ui.js  # record/upload screen (Settings)
│   └── progress.js          # localStorage progress tracking
├── assets/
│   ├── images/   # optional extra local image assets
│   ├── audio/    # optional extra local audio assets
│   └── icons/    # favicon
└── data/
    └── abakada.json   # canonical structured alphabet data source
```

## Adding your own voice/photos

1. Open the app → **Settings** → **Media Manager**.
2. Tap a letter to expand it.
3. Tap **Mag-upload ng Larawan** to choose a photo from your device, or tap
   the microphone icon next to "Tunog ng Letra"/"Tunog ng Salita" to record
   your own pronunciation.
4. Your recording/photo is saved instantly and used automatically in Learn,
   every game, and the Quiz. Tap the trash icon to remove it and fall back
   to the built-in illustration/voice.

## Built to grow

The data layer (`data/abakada.json`, `js/abakada-data.js`) and screen router
(`js/app.js`) are intentionally modular so new learning modules — Numbers,
Colors, Shapes, Animals, Fruits, Body Parts, Letter Tracing, Tagalog
Stories — can be added later as new screens without reworking existing code.

## Packaging as a mobile app

This app was structured so it can be dropped into a Capacitor project or a
native WebView with little to no changes — everything is relative-pathed
static HTML/CSS/JS with local storage (`localStorage` + `IndexedDB`) for all
persistence, and no server/build step is required.
