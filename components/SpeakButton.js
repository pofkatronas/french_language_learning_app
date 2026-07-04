import { speak } from "../lib/speech";

export default function SpeakButton({ text, size = 18 }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        speak(text);
      }}
      aria-label={`Listen to "${text}"`}
      style={{
        background: "none",
        border: "none",
        fontSize: size,
        padding: "2px 4px",
        lineHeight: 1,
        flexShrink: 0,
      }}
    >
      🔊
    </button>
  );
}
