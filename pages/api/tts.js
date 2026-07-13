// High-quality French text-to-speech.
//
// Provider is chosen by environment:
//   - ELEVENLABS_API_KEY set   → ElevenLabs (best quality, ~natural voice)
//   - otherwise                → Google Translate's French voice (free, no key)
//
// Responses are MP3 with long cache headers, so the service worker can keep
// phrases playable offline after they've been heard once.

const MAX_TEXT_LENGTH = 200;

// Any ElevenLabs voice speaks French with the multilingual model. Override
// with ELEVENLABS_VOICE_ID to pick a native French voice from their library.
const DEFAULT_ELEVENLABS_VOICE = "21m00Tcm4TlvDq8ikWAM"; // "Rachel"

async function fetchElevenLabs(text, slow) {
  const voiceId = process.env.ELEVENLABS_VOICE_ID || DEFAULT_ELEVENLABS_VOICE;
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_64`,
    {
      method: "POST",
      headers: {
        "xi-api-key": process.env.ELEVENLABS_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        // Multilingual model auto-detects French from the text itself.
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          speed: slow ? 0.7 : 0.9,
        },
      }),
    }
  );
  if (!res.ok) {
    throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

async function fetchGoogleTranslate(text, slow) {
  const params = new URLSearchParams({
    ie: "UTF-8",
    client: "tw-ob",
    tl: "fr",
    ttsspeed: slow ? "0.24" : "1",
    q: text,
  });
  const res = await fetch(
    `https://translate.google.com/translate_tts?${params}`,
    {
      headers: {
        // The endpoint rejects requests without a browser-like user agent.
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        Referer: "https://translate.google.com/",
      },
    }
  );
  if (!res.ok) {
    throw new Error(`Google Translate TTS ${res.status}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

export default async function handler(req, res) {
  const text = (req.query.text || "").toString().trim();
  const slow = req.query.slow === "1";

  if (!text) {
    return res.status(400).json({ error: "Missing ?text=" });
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return res.status(400).json({ error: "Text too long" });
  }

  let audio;
  try {
    if (process.env.ELEVENLABS_API_KEY) {
      try {
        audio = await fetchElevenLabs(text, slow);
      } catch (err) {
        // Key exhausted/invalid or API hiccup — degrade to the free voice
        // rather than failing the request.
        console.error("ElevenLabs failed, falling back to Google:", err);
        audio = await fetchGoogleTranslate(text, slow);
      }
    } else {
      audio = await fetchGoogleTranslate(text, slow);
    }
  } catch (err) {
    console.error("TTS failed:", err);
    return res.status(502).json({ error: "TTS unavailable" });
  }

  res.setHeader("Content-Type", "audio/mpeg");
  res.setHeader("Content-Length", audio.length);
  // Same text always yields the same audio — cache aggressively (browser,
  // service worker, and Vercel edge).
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  return res.status(200).send(audio);
}
