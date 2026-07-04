import { useMemo, useState } from "react";
import { dictionary, dictionaryTopics } from "../data/dictionary";
import DictRow from "./DictRow";

export default function DictionaryTab({ included, onToggle, onIncludeMany }) {
  const [topic, setTopic] = useState("all");

  const pills = useMemo(
    () => [
      { id: "all", label: "All", icon: "🗂" },
      { id: "included", label: `In my set (${included.size})`, icon: "✓" },
      ...dictionaryTopics,
    ],
    [included.size]
  );

  const entries =
    topic === "all"
      ? dictionary
      : topic === "included"
      ? dictionary.filter((d) => included.has(d.id))
      : dictionary.filter((d) => d.topic === topic);

  const notIncluded = entries.filter((d) => !included.has(d.id));

  return (
    <>
      <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 16, lineHeight: 1.6 }}>
        {dictionary.length} words and phrases, separate from your personal vocabulary. Tap{" "}
        <strong>+</strong> to add one to your flashcard reviews and spelling practice — tap{" "}
        <strong>✓</strong> to take it back out (your progress is kept).
      </p>

      <div
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          paddingBottom: 4,
          marginBottom: 12,
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
        }}
      >
        {pills.map((t) => {
          const active = topic === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTopic(t.id)}
              style={{
                padding: "6px 14px",
                border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
                background: active ? "var(--accent-bg)" : "transparent",
                color: active ? "var(--accent-text)" : "var(--text-secondary)",
                borderRadius: 20,
                fontSize: 13,
                fontWeight: active ? 600 : 400,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {t.icon} {t.label}
            </button>
          );
        })}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
          {entries.length} entr{entries.length === 1 ? "y" : "ies"}
          {topic !== "included" && ` · ${entries.length - notIncluded.length} in your set`}
        </div>
        {topic !== "all" && topic !== "included" && notIncluded.length > 0 && (
          <button
            onClick={() => onIncludeMany(notIncluded.map((d) => d.id))}
            style={{
              border: "1px solid var(--accent)",
              background: "transparent",
              color: "var(--accent-text)",
              borderRadius: 8,
              padding: "4px 10px",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            + Include all {notIncluded.length}
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)", fontSize: 14 }}>
          Nothing included yet — browse a topic and tap +.
        </div>
      ) : (
        entries.map((d) => (
          <DictRow key={d.id} entry={d} included={included.has(d.id)} onToggle={() => onToggle(d.id)} />
        ))
      )}
    </>
  );
}
