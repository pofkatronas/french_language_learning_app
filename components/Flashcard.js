import { CAT_STYLES } from "./catStyles";
import SpeakButton from "./SpeakButton";

export default function Flashcard({ card, flipped, onFlip, starred, onStar }) {
  const cs = CAT_STYLES[card.cat] || {};

  return (
    <div
      onClick={onFlip}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: 16,
        padding: "2.5rem 1.5rem",
        textAlign: "center",
        cursor: "pointer",
        minHeight: 220,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        marginBottom: 16,
        userSelect: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 12,
          left: 14,
          fontSize: 11,
          padding: "3px 9px",
          borderRadius: 20,
          background: cs.bg,
          color: cs.text,
          fontWeight: 600,
        }}
      >
        {card.cat}
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); onStar(); }}
        aria-label={starred ? "Unstar" : "Star phrase"}
        style={{
          position: "absolute",
          top: 10,
          right: 12,
          background: "none",
          border: "none",
          fontSize: 22,
          color: starred ? "#f59e0b" : "var(--text-muted)",
          padding: 4,
        }}
      >
        {starred ? "★" : "☆"}
      </button>

      <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 18 }}>
        {flipped ? "English" : "Français"}
      </div>
      <div style={{ fontSize: flipped ? 20 : 22, fontWeight: 600, lineHeight: 1.4, marginBottom: 12 }}>
        {flipped ? card.en : card.fr}
      </div>
      {!flipped && (
        <>
          <div style={{ fontSize: 14, color: "var(--text-muted)", fontStyle: "italic", display: "flex", alignItems: "center", gap: 6 }}>
            /{card.ph}/ <SpeakButton text={card.fr} size={20} />
          </div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>
            tap 🔊 again = slower
          </div>
        </>
      )}
      {flipped && card.tip && (
        <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4, maxWidth: 340 }}>
          💡 {card.tip}
        </div>
      )}

      <div style={{ position: "absolute", bottom: 12, right: 14, fontSize: 11, color: "var(--text-muted)" }}>
        tap to flip
      </div>
    </div>
  );
}
