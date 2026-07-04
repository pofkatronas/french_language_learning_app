import { pronunciationRules, grammarNotes, numbers } from "../data/guide";
import SpeakButton from "./SpeakButton";

function SectionTitle({ children }) {
  return (
    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em", margin: "24px 0 10px" }}>
      {children}
    </div>
  );
}

export default function GuideTab() {
  return (
    <>
      <SectionTitle>🔤 Pronunciation basics</SectionTitle>
      <div style={{ border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        {pronunciationRules.map((r, i) => (
          <div
            key={r.sound}
            style={{
              padding: "10px 14px",
              borderBottom: i < pronunciationRules.length - 1 ? "1px solid var(--border)" : "none",
              background: i % 2 === 0 ? "var(--surface)" : "transparent",
            }}
          >
            <div style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
              <span style={{ fontWeight: 700, fontSize: 14, minWidth: 84, color: "var(--accent-text)" }}>{r.sound}</span>
              <span style={{ fontSize: 13, flex: 1 }}>{r.rule}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", fontStyle: "italic", marginTop: 2, paddingLeft: 94 }}>
              {r.example}
            </div>
          </div>
        ))}
      </div>

      <SectionTitle>⚡ Grammar in 60 seconds</SectionTitle>
      {grammarNotes.map((g) => (
        <div key={g.topic} style={{ padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{g.topic}</div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>{g.note}</div>
        </div>
      ))}

      <SectionTitle>🔢 Numbers 1–10</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {numbers.map((n) => (
          <div
            key={n.value}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 12px",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 10,
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 700, color: "var(--accent-text)", minWidth: 22 }}>{n.value}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{n.fr}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", fontStyle: "italic" }}>/{n.ph}/</div>
            </div>
            <SpeakButton text={n.fr.split(" / ")[0]} size={15} />
          </div>
        ))}
      </div>
    </>
  );
}
