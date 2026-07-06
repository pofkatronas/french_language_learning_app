// Text-to-speech via the Web Speech API. iOS ships on-device French voices,
// so this works offline once the voice is on the phone.

const RATE_NORMAL = 0.7; // already slowed down for learners
const RATE_SLOW = 0.45; // extra slow: tap the same phrase again to get this
const REPEAT_WINDOW_MS = 6000;

let cachedVoice = null;
let lastText = null;
let lastSpokenAt = 0;
let lastWasSlow = false;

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

export function speak(text) {
  if (!speechAvailable()) return;
  const synth = window.speechSynthesis;
  synth.cancel(); // stop anything already playing

  // Tapping the same phrase again shortly after alternates normal ↔ extra
  // slow, so a hard-to-catch phrase can be replayed word by word.
  const now = Date.now();
  const isRepeat = text === lastText && now - lastSpokenAt < REPEAT_WINDOW_MS;
  const slow = isRepeat && !lastWasSlow;
  lastText = text;
  lastSpokenAt = now;
  lastWasSlow = slow;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "fr-FR";
  utterance.rate = slow ? RATE_SLOW : RATE_NORMAL;
  if (!cachedVoice) cachedVoice = pickFrenchVoice();
  if (cachedVoice) utterance.voice = cachedVoice;
  synth.speak(utterance);
}
