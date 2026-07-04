// localStorage helpers — all guarded for SSR (Next.js renders on the server first).

const KEYS = {
  customWords: "fh_customWords",
  srs: "fh_srs",
  starred: "fh_starred",
  included: "fh_included",
};

function read(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or private mode — fail silently, app still works in-memory
  }
}

export function loadCustomWords() {
  return read(KEYS.customWords, []);
}

export function saveCustomWords(words) {
  write(KEYS.customWords, words);
}

export function loadSrs() {
  return read(KEYS.srs, {});
}

export function saveSrs(srs) {
  write(KEYS.srs, srs);
}

export function loadStarred() {
  return new Set(read(KEYS.starred, []));
}

export function saveStarred(starredSet) {
  write(KEYS.starred, [...starredSet]);
}

export function loadIncluded() {
  return new Set(read(KEYS.included, []));
}

export function saveIncluded(includedSet) {
  write(KEYS.included, [...includedSet]);
}
