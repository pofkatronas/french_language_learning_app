import { useMemo, useState } from "react";
import { getDueCards, previewInterval } from "../lib/srs";
import Flashcard from "./Flashcard";

const GRADE_BUTTONS = [
  { grade: "again", label: "Again", bg: "var(--danger-bg)",  text: "var(--danger-text)" },
  { grade: "good",  label: "Good",  bg: "var(--success-bg)", text: "var(--success-text)" },
  { grade: "easy",  label: "Easy",  bg: "var(--accent-bg)",  text: "var(--accent-text)" },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function ReviewTab({ allCards, srs, onGrade, starred, toggleStar }) {
  // Queue is computed once when the tab mounts; grading mutates it locally.
  const [queue, setQueue] = useState(() => getDueCards(allCards, srs).map((c) => c.id));
  const [flipped, setFlipped] = useState(false);
  const [freePractice, setFreePractice] = useState(false);
  const [doneCount, setDoneCount] = useState(0);

  const cardById = useMemo(() => {
    const m = new Map();
    allCards.forEach((c) => m.set(c.id, c));
    return m;
  }, [allCards]);

  const currentCard = queue.length > 0 ? cardById.get(queue[0]) : null;

  const handleGrade = (g) => {
    if (!currentCard) return;
    if (!freePractice) onGrade(currentCard.id, g);
    setFlipped(false);
    setQueue((q) => {
      const rest = q.slice(1);
      // "Again" re-queues the card a few positions later in this session.
      return g === "again" ? [...rest.slice(0, 3), q[0], ...rest.slice(3)] : rest;
    });
    if (g !== "again") setDoneCount((n) => n + 1);
  };

  const startFreePractice = () => {
    setQueue(shuffle(allCards.map((c) => c.id)));
    setFreePractice(true);
    setFlipped(false);
  };

  if (!currentCard) {
    return (
      <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>🎉</div>
        <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 6 }}>
          {doneCount > 0 ? `${doneCount} cards reviewed — done for today!` : "Nothing due right now"}
        </div>
        <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>
          Cards come back automatically when it&apos;s time to review them.
        </p>
        <button
          onClick={startFreePractice}
          style={{
            padding: "10px 22px",
            border: "1px solid var(--accent)",
            background: "var(--accent-bg)",
            color: "var(--accent-text)",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          Keep practicing anyway
        </button>
      </div>
    );
  }

  const srsState = srs[currentCard.id];

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
          {freePractice ? "🔁 Free practice (not scheduled)" : `📚 ${queue.length} card${queue.length === 1 ? "" : "s"} to review`}
        </div>
        {!freePractice && doneCount > 0 && (
          <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{doneCount} done</div>
        )}
      </div>

      <Flashcard
        card={currentCard}
        flipped={flipped}
        onFlip={() => setFlipped((f) => !f)}
        starred={starred.has(currentCard.id)}
        onStar={() => toggleStar(currentCard.id)}
      />

      {flipped ? (
        <div style={{ display: "flex", gap: 10 }}>
          {GRADE_BUTTONS.map((b) => (
            <button
              key={b.grade}
              onClick={() => handleGrade(b.grade)}
              style={{
                flex: 1,
                padding: "12px 4px",
                border: "1px solid var(--border)",
                background: b.bg,
                color: b.text,
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              {b.label}
              {!freePractice && (
                <div style={{ fontSize: 11, fontWeight: 400, opacity: 0.8, marginTop: 2 }}>
                  {previewInterval(srsState, b.grade)}
                </div>
              )}
            </button>
          ))}
        </div>
      ) : (
        <button
          onClick={() => setFlipped(true)}
          style={{
            width: "100%",
            padding: "12px",
            border: "1px solid var(--border)",
            background: "var(--surface)",
            color: "var(--text)",
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          Show answer
        </button>
      )}
    </>
  );
}
