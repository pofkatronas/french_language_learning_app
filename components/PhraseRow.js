import { useState } from "react";
import SpeakButton from "./SpeakButton";

export default function PhraseRow({ phrase, starred, onStar, onDelete }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onClick={() => setExpanded((e) => !e)}
      style={{
        padding: "14px 0",
        borderBottom: "1px solid var(--border)",
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 3 }}>
            {phrase.fr}
            {phrase.level && (
              <span
                style={{
                  marginLeft: 8,
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "2px 6px",
                  borderRadius: 10,
                  background: "var(--danger-bg)",
                  color: "var(--danger-text)",
                  verticalAlign: "middle",
                }}
              >
                {phrase.level}
              </span>
            )}
          </div>
          <div style={{ fontSize: 14, color: "var(--text-secondary)" }}>{phrase.en}</div>
          {expanded && (
            <>
              <div style={{ fontSize: 13, color: "var(--text-muted)", fontStyle: "italic", marginTop: 6 }}>
                /{phrase.ph}/
              </div>
              {phrase.tip && (
                <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 6 }}>
                  💡 {phrase.tip}
                </div>
              )}
            </>
          )}
        </div>
        <SpeakButton text={phrase.fr} />
        <button
          onClick={(e) => { e.stopPropagation(); onStar(); }}
          aria-label={starred ? "Unstar" : "Star phrase"}
          style={{
            background: "none",
            border: "none",
            padding: "2px 4px",
            fontSize: 20,
            color: starred ? "#f59e0b" : "var(--text-muted)",
            flexShrink: 0,
            lineHeight: 1,
          }}
        >
          {starred ? "★" : "☆"}
        </button>
        {onDelete && (
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(); }}
            aria-label="Delete word"
            style={{
              background: "none",
              border: "none",
              padding: "2px 4px",
              fontSize: 16,
              color: "var(--text-muted)",
              flexShrink: 0,
              lineHeight: 1,
            }}
          >
            🗑
          </button>
        )}
      </div>
    </div>
  );
}
