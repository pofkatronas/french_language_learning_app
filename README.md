# French for the Road 🇫🇷

An offline French learning PWA for the hitchhike Brussels → Normandy → Bordeaux → Biarritz → Pyrenees → Madrid.

## Features

- **📖 61 phrases** in 8 categories — hitchhiking, small talk, directions, food, accommodation, emergency, funny icebreakers, and curse words (with severity ratings)
- **🧠 Spaced repetition** — flashcards scheduled with an SM-2-style algorithm; grade yourself Again / Good / Easy and cards come back exactly when you're about to forget them
- **✍️ Spelling practice** — see the English, type the French; accent- and punctuation-forgiving with letter-by-letter feedback
- **🔊 Speaks French** — every phrase has a speaker button using the iPhone's built-in French voice (works offline)
- **➕ Add your own words** — anything you pick up on the road joins your reviews and spelling practice automatically
- **📘 Guide** — pronunciation rules, 60-second grammar, numbers 1–10
- **100% offline** — all data lives on your phone (localStorage); no account, no API keys, no internet needed after first load

## Deploy in 3 steps

### 1. Install dependencies

```bash
npm install
```

### 2. Test locally

```bash
npm run dev
# Open http://localhost:3000
```

### 3. Deploy to Vercel

```bash
npx vercel
```

Vercel will ask you to log in on the first run and auto-detects Next.js. No environment variables needed.

**Or deploy via the Vercel dashboard:** push this repo to GitHub → vercel.com → New Project → Import your repo → Deploy.

## Install as a phone app (PWA)

After deploying:

**iPhone (Safari):** Open your Vercel URL → Share button (bottom center) → "Add to Home Screen"

**Android (Chrome):** Open your Vercel URL → three-dot menu → "Install App"

The app appears on your home screen and works fully offline afterwards. Your vocabulary and review progress are stored on the device.

> ⚠️ Progress lives in browser storage — clearing Safari website data erases it.

## Adding phrases in code

Edit `data/phrases.js`. Each phrase is:

```js
{ id: 62, fr: "Excusez-moi", en: "Excuse me", ph: "ex-koo-zay-mwah", cat: "smalltalk" }
```

Categories: `hitchhiking` | `smalltalk` | `directions` | `food` | `accommodation` | `emergency` | `funny` | `curse`

(Or just use the **Words** tab in the app — no code needed.)
