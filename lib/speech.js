// Text-to-speech with two layers:
//
//   1. High-quality voice from /api/tts (ElevenLabs if configured on the
//      server, otherwise Google Translate's French voice). Audio is cached by
//      the service worker, so phrases heard once keep the good voice offline.
//   2. Web Speech API fallback (the device's built-in French voice) when the
//      network voice can't load — e.g. offline for a phrase never heard yet.

const RATE_NORMAL = 0.7; // fallback voice: already slowed down for learners
const RATE_SLOW = 0.45; // fallback voice: extra slow
const REPEAT_WINDOW_MS = 6000;

let cachedVoice = null;
let lastText = null;
let lastSpokenAt = 0;
let lastWasSlow = false;
let player = null; // shared <audio> element, created on first tap

function pickFrenchVoice() {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const french = voices.filter((v) => v.lang.startsWith("fr"));
  if (!french.length) return null;
  // Higher-quality voices first (iOS labels them "Enhanced"/"Premium"),
  // then prefer fr-FR and on-device voices.
  const score = (v) =>
    (/(enhanced|premium|améliorée|amelioree)/i.test(v.name) ? 4 : 0) +
    (v.lang === "fr-FR" ? 2 : 0) +
    (v.localService ? 1 : 0);
  return french.sort((a, b) => score(b) - score(a))[0];
}

// Voices load asynchronously on iOS/Safari — warm the cache when they arrive.
if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.addEventListener?.("voiceschanged", () => {
    cachedVoice = pickFrenchVoice();
  });
}

export function speechAvailable() {
  return typeof window !== "undefined" && !!window.speechSynthesis;
}

function speakWithDevice(text, slow) {
  if (!speechAvailable()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "fr-FR";
  utterance.rate = slow ? RATE_SLOW : RATE_NORMAL;
  if (!cachedVoice) cachedVoice = pickFrenchVoice();
  if (cachedVoice) utterance.voice = cachedVoice;
  synth.speak(utterance);
}

export function speak(text) {
  if (typeof window === "undefined") return;

  // Tapping the same phrase again shortly after alternates normal ↔ slow,
  // so a hard-to-catch phrase can be replayed word by word.
  const now = Date.now();
  const isRepeat = text === lastText && now - lastSpokenAt < REPEAT_WINDOW_MS;
  const slow = isRepeat && !lastWasSlow;
  lastText = text;
  lastSpokenAt = now;
  lastWasSlow = slow;

  // Stop whatever is currently playing.
  window.speechSynthesis?.cancel();
  if (player) {
    player.pause();
    player.onerror = null;
  }

  // The element must be created (and play() called) synchronously inside the
  // tap handler, or iOS Safari blocks the audio.
  if (!player) player = new Audio();
  player.src = `/api/tts?text=${encodeURIComponent(text)}&slow=${slow ? 1 : 0}`;
  player.onerror = () => speakWithDevice(text, slow);
  player.play().catch(() => speakWithDevice(text, slow));
}
