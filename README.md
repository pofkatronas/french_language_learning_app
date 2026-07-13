# French for the Road 🇫🇷

An offline French learning PWA for the hitchhike Brussels → Normandy → Bordeaux → Biarritz → Pyrenees → Madrid.

## Features

- **📖 61 phrases** in 8 categories — hitchhiking, small talk, directions, food, accommodation, emergency, funny icebreakers, and curse words (with severity ratings)
- **🧠 Spaced repetition** — flashcards scheduled with an SM-2-style algorithm; grade yourself Again / Good / Easy and cards come back exactly when you're about to forget them
- **✍️ Spelling practice** — see the English, type the French; accent- and punctuation-forgiving with letter-by-letter feedback
- **🔊 Speaks French** — every phrase has a speaker button with a natural-sounding voice (Google Translate's French voice by default, or ElevenLabs if you add an API key); tap the same phrase twice for a slowed-down replay. Phrases you've heard are cached, and the phone's built-in French voice covers anything not yet cached offline
- **➕ Add your own words** — anything you pick up on the road joins your reviews and spelling practice automatically
- **📘 Guide** — pronunciation rules, 60-second grammar, numbers 1–10
- **Offline-first** — all data lives on your phone (localStorage); no account needed. Audio for phrases you've already listened to is cached for offline use; new phrases fall back to the device's built-in voice when offline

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

## Voice quality (optional: ElevenLabs)

Out of the box the speaker buttons use **Google Translate's French voice** — free, no setup.

For an even more natural voice, add an [ElevenLabs](https://elevenlabs.io) API key (free tier: 10k credits/month) in Vercel → Project → Settings → Environment Variables:

| Variable | Value |
| --- | --- |
| `ELEVENLABS_API_KEY` | your API key |
| `ELEVENLABS_VOICE_ID` | *(optional)* a voice ID from the [voice library](https://elevenlabs.io/app/voice-library) — pick a native French one for best results |

Redeploy after adding the variables. If the ElevenLabs quota runs out, the app automatically falls back to the Google voice.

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
