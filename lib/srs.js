// SM-2-lite spaced repetition.
// Card state: { reps, interval (days), ease, due (ms timestamp), lapses }
// Grades: "again" | "good" | "easy"

const DAY = 24 * 60 * 60 * 1000;
const MIN_EASE = 1.3;
const START_EASE = 2.5;

export function newCardState() {
  return { reps: 0, interval: 0, ease: START_EASE, due: Date.now(), lapses: 0 };
}

export function grade(state, g) {
  const s = state ? { ...state } : newCardState();
  const now = Date.now();

  if (g === "again") {
    s.ease = Math.max(MIN_EASE, s.ease - 0.2);
    s.interval = 0;
    s.lapses += 1;
    s.due = now; // stays in today's queue
  } else if (g === "good") {
    s.interval = s.reps === 0 || s.interval === 0 ? 1 : s.interval * s.ease;
    s.reps += 1;
    s.due = now + s.interval * DAY;
  } else if (g === "easy") {
    s.ease = s.ease + 0.05;
    s.interval = s.reps === 0 || s.interval === 0 ? 2.5 : s.interval * s.ease * 1.3;
    s.reps += 1;
    s.due = now + s.interval * DAY;
  }
  return s;
}

// Cards due now (studied before) plus never-seen cards, capped for sane sessions.
export function getDueCards(allCards, srsState, { newLimit = 15 } = {}) {
  const now = Date.now();
  const due = [];
  const fresh = [];
  for (const card of allCards) {
    const s = srsState[card.id];
    if (!s) fresh.push(card);
    else if (s.due <= now) due.push(card);
  }
  // Overdue first (most overdue at the front), then a batch of new cards.
  // Words the user chose themselves (personal "c_" / dictionary "d_") jump
  // ahead of the built-in phrases in the new-card batch.
  due.sort((a, b) => srsState[a.id].due - srsState[b.id].due);
  const chosen = fresh.filter((c) => typeof c.id === "string");
  const builtIn = fresh.filter((c) => typeof c.id !== "string");
  return [...due, ...[...chosen, ...builtIn].slice(0, newLimit)];
}

export function countSeen(srsState) {
  return Object.keys(srsState).length;
}

// Human label for when a card comes back, used on grade buttons.
export function previewInterval(state, g) {
  const next = grade(state, g);
  if (next.interval === 0) return "now";
  if (next.interval < 1.5) return "1 d";
  return `${Math.round(next.interval)} d`;
}
