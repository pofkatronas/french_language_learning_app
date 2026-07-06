import { useMemo, useRef, useState } from "react";
import { getDueCards } from "../lib/srs";
import { speak } from "../lib/speech";
import SpeakButton from "./SpeakButton";

// Case- and accent-insensitive, punctuation ignored.
export function normalizeAnswer(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function CharDiff({ typed, target }) {
  const t = normalizeAnswer(typed);
  const g = normalizeAnswer(target);
  return (
    <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 15, letterSpacing: "0.02em" }}>
      {[...t].map((ch, i) => (
        <span key={i} style={{ color: g[i] === ch ? "var(--success-text)" : "var(--danger-text)", fontWeight: g[i] === ch ? 400 : 700 }}>
          {ch === " " ? " " : ch}
        </span>
      ))}
      {t.length < g.length && (
        <span style={{ color: "var(--text-muted)" }}>{g.slice(t.length)}</span>
      )}
    </div>
  );
}

export default function PracticeTab({ allCards, srs, onGrade }) {
  // Placeholder phrases like "Je vais à [ville]" are awkward to type — skip them.
  const pool = useMemo(() => {
    const typeable = allCards.filter((c) => !c.fr.includes("["));
    const due = getDueCards(typeable, srs, { newLimit: 10 });
    return shuffle(due.length >= 5 ? due : typeable);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null); // null | "correct" | "wrong"
  const [attempts, setAttempts] = useState(0);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const inputRef = useRef(null);

  const card = pool.length > 0 ? pool[idx % pool.length] : null;
  if (!card) return null;

  const check = () => {
    if (!input.trim()) return;
    const ok = normalizeAnswer(input) === normalizeAnswer(card.fr);
    if (ok) {
      setResult("correct");
      // First-try success counts as a real review.
      if (attempts === 0) {
        onGrade(card.id, "good");
        setScore((s) => ({ right: s.right + 1, total: s.total + 1 }));
      }
      speak(card.fr);
    } else {
      setResult("wrong");
      if (attempts === 0) setScore((s) => ({ ...s, total: s.total + 1 }));
      setAttempts((a) => a + 1);
    }
  };

  const next = () => {
    setIdx((i) => i + 1);
    setInput("");
    setResult(null);
    setAttempts(0);
    inputRef.current?.focus();
  };

  const reveal = () => {
    setResult("wrong");
    setAttempts((a) => a + 1);
    setInput(card.fr);
  };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, fontSize: 13, color: "var(--text-secondary)" }}>
        <span>✍️ Type the French</span>
        {score.total > 0 && <span>{score.right}/{score.total} first-try</span>}
      </div>

      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 16,
          padding: "1.75rem 1.25rem",
          textAlign: "center",
          marginBottom: 16,
        }}
      >
        <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
          English
        </div>
        <div style={{ fontSize: 19, fontWeight: 600, lineHeight: 1.4, marginBottom: 10 }}>{card.en}</div>
        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
          Need a hint? Listen: <SpeakButton text={card.fr} size={20} />
          <span style={{ fontSize: 11 }}> (tap again = slower)</span>
        </div>
      </div>

      <input
        ref={inputRef}
        type="text"
        placeholder="Type it in French… (accents optional)"
        value={input}
        onChange={(e) => { setInput(e.target.value); if (result === "wrong") setResult(null); }}
        onKeyDown={(e) => {
          if (e.key !== "Enter") return;
          if (result === "correct") next();
          else check();
        }}
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        style={{ marginBottom: 12 }}
      />

      {result === "correct" && (
        <div
          style={{
            background: "var(--success-bg)",
            color: "var(--success-text)",
            borderRadius: 10,
            padding: "12px 16px",
            fontSize: 15,
            marginBottom: 12,
          }}
        >
          ✓ Correct! <strong>{card.fr}</strong>
          <div style={{ fontSize: 13, fontStyle: "italic", opacity: 0.85, marginTop: 2 }}>/{card.ph}/</div>
        </div>
      )}

      {result === "wrong" && (
        <div
          style={{
            background: "var(--danger-bg)",
            borderRadius: 10,
            padding: "12px 16px",
            fontSize: 14,
            marginBottom: 12,
          }}
        >
          <div style={{ color: "var(--danger-text)", fontWeight: 600, marginBottom: 6 }}>Not quite — check the letters:</div>
          <CharDiff typed={input} target={card.fr} />
          <div style={{ marginTop: 8, color: "var(--text-secondary)" }}>
            Answer: <strong style={{ color: "var(--text)" }}>{card.fr}</strong>{" "}
            <span style={{ fontStyle: "italic" }}>/{card.ph}/</span>
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        {result === "correct" ? (
          <button
            onClick={next}
            style={{ flex: 1, padding: "12px", border: "none", background: "var(--accent)", color: "#fff", borderRadius: 10, fontSize: 14, fontWeight: 600 }}
          >
            Next word →
          </button>
        ) : (
          <>
            <button
              onClick={check}
              style={{ flex: 2, padding: "12px", border: "none", background: "var(--accent)", color: "#fff", borderRadius: 10, fontSize: 14, fontWeight: 600 }}
            >
              Check
            </button>
            <button
              onClick={attempts > 0 && result === "wrong" ? next : reveal}
              style={{ flex: 1, padding: "12px", border: "1px solid var(--border)", background: "transparent", color: "var(--text-secondary)", borderRadius: 10, fontSize: 14 }}
            >
              {attempts > 0 && result === "wrong" ? "Skip →" : "Show me"}
            </button>
          </>
        )}
      </div>
    </>
  );
}
