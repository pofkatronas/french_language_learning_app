import { useState } from "react";
import SpeakButton from "./SpeakButton";

// Like PhraseRow, but with an include/exclude toggle instead of star/delete.
export default function DictRow({ entry, included, onToggle }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onClick={() => setExpanded((e) => !e)}
      style={{
        padding: "12px 0",
        borderBottom: "1px solid var(--border)",
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 3 }}>{entry.fr}</div>
          <div style={{ fontSize: 14, color: "var(--text-secondary)" }}>{entry.en}</div>
          {expanded && (
            <div style={{ fontSize: 13, color: "var(--text-muted)", fontStyle: "italic", marginTop: 6 }}>
              /{entry.ph}/
            </div>
          )}
        </div>
        <SpeakButton text={entry.fr} />
        <button
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
          aria-label={included ? "Remove from my learning set" : "Add to my learning set"}
          style={{
            border: `1px solid ${included ? "var(--success-text)" : "var(--border)"}`,
            background: included ? "var(--success-bg)" : "transparent",
            color: included ? "var(--success-text)" : "var(--text-secondary)",
            borderRadius: 8,
            padding: "4px 10px",
            fontSize: 14,
            fontWeight: 700,
            flexShrink: 0,
            lineHeight: 1.2,
          }}
        >
          {included ? "✓" : "+"}
        </button>
      </div>
    </div>
  );
}
