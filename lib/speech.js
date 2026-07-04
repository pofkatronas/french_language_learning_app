// Text-to-speech via the Web Speech API. iOS ships on-device French voices,
// so this works offline once the voice is on the phone.

let cachedVoice = null;

function pickFrenchVoice() {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  // Prefer fr-FR, then any French voice.
  return (
    voices.find((v) => v.lang === "fr-FR" && v.localService) ||
    voices.find((v) => v.lang === "fr-FR") ||
    voices.find((v) => v.lang.startsWith("fr")) ||
    null
  );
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

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "fr-FR";
  utterance.rate = 0.9; // slightly slower for learners
  if (!cachedVoice) cachedVoice = pickFrenchVoice();
  if (cachedVoice) utterance.voice = cachedVoice;
  synth.speak(utterance);
}
