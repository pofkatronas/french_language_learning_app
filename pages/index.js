import { useCallback, useEffect, useMemo, useState } from "react";
import Head from "next/head";
import { phrases } from "../data/phrases";
import { dictionary } from "../data/dictionary";
import { grade } from "../lib/srs";
import {
  loadCustomWords, saveCustomWords,
  loadSrs, saveSrs,
  loadStarred, saveStarred,
  loadIncluded, saveIncluded,
} from "../lib/storage";
import CategoryPills from "../components/CategoryPills";
import PhraseRow from "../components/PhraseRow";
import DictRow from "../components/DictRow";
import ReviewTab from "../components/ReviewTab";
import PracticeTab from "../components/PracticeTab";
import MyWordsTab from "../components/MyWordsTab";
import GuideTab from "../components/GuideTab";
import DictionaryTab from "../components/DictionaryTab";

const TABS = [
  { id: "review",   label: "Review",   icon: "🧠" },
  { id: "phrases",  label: "Phrases",  icon: "📖" },
  { id: "practice", label: "Practice", icon: "✍️" },
  { id: "words",    label: "Words",    icon: "➕" },
  { id: "dict",     label: "Dict",     icon: "📕" },
  { id: "guide",    label: "Guide",    icon: "📘" },
];

export default function Home() {
  const [tab, setTab] = useState("review");
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("all");

  // Persisted state — loaded after mount so SSR markup stays stable.
  const [hydrated, setHydrated] = useState(false);
  const [customWords, setCustomWords] = useState([]);
  const [srs, setSrs] = useState({});
  const [starred, setStarred] = useState(new Set());
  const [included, setIncluded] = useState(new Set());

  useEffect(() => {
    setCustomWords(loadCustomWords());
    setSrs(loadSrs());
    setStarred(loadStarred());
    setIncluded(loadIncluded());
    setHydrated(true);
  }, []);

  const allCards = useMemo(() => {
    const dictCards = dictionary
      .filter((d) => included.has(d.id))
      .map((d) => ({ ...d, cat: "dict" }));
    return [...phrases, ...customWords, ...dictCards];
  }, [customWords, included]);

  const toggleStar = useCallback((id) => {
    setStarred((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveStarred(next);
      return next;
    });
  }, []);

  const toggleInclude = useCallback((id) => {
    setIncluded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveIncluded(next);
      return next;
    });
  }, []);

  const includeMany = useCallback((ids) => {
    setIncluded((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => next.add(id));
      saveIncluded(next);
      return next;
    });
  }, []);

  const gradeCard = useCallback((id, g) => {
    setSrs((prev) => {
      const next = { ...prev, [id]: grade(prev[id], g) };
      saveSrs(next);
      return next;
    });
  }, []);

  const addWord = useCallback((word) => {
    setCustomWords((prev) => {
      const next = [...prev, { ...word, id: `c_${Date.now()}` }];
      saveCustomWords(next);
      return next;
    });
  }, []);

  const updateWord = useCallback((id, word) => {
    setCustomWords((prev) => {
      const next = prev.map((w) => (w.id === id ? { ...w, ...word } : w));
      saveCustomWords(next);
      return next;
    });
  }, []);

  const deleteWord = useCallback((id) => {
    setCustomWords((prev) => {
      const next = prev.filter((w) => w.id !== id);
      saveCustomWords(next);
      return next;
    });
    setSrs((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      saveSrs(next);
      return next;
    });
    setStarred((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      saveStarred(next);
      return next;
    });
  }, []);

  const matches = (p) =>
    p.fr.toLowerCase().includes(search.toLowerCase()) ||
    p.en.toLowerCase().includes(search.toLowerCase());

  const searchResults = search.length > 1 ? allCards.filter(matches) : [];
  // Also surface dictionary entries not yet in the learning set, with an include button.
  const dictSearchResults =
    search.length > 1 ? dictionary.filter((d) => !included.has(d.id) && matches(d)) : [];

  const browsePhrases = cat === "all" ? allCards : allCards.filter((p) => p.cat === cat);

  return (
    <>
      <Head>
        <title>French for the Road</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>

      <div
        style={{
          maxWidth: "var(--max-w, 520px)",
          margin: "0 auto",
          padding: "env(safe-area-inset-top, 16px) 20px 40px",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, paddingTop: 16 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 600, marginBottom: 2 }}>French for the Road 🇫🇷</h1>
            <p style={{ fontSize: 12, color: "var(--text-muted)" }}>Brussels → Normandy → Bordeaux → Madrid</p>
          </div>
          <div
            style={{
              fontSize: 12,
              color: "var(--text-muted)",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "4px 10px",
              borderRadius: 8,
              whiteSpace: "nowrap",
            }}
          >
            {allCards.length} phrases
          </div>
        </div>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: 20 }}>
          <span
            style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
              fontSize: 16,
              pointerEvents: "none",
            }}
          >
            🔍
          </span>
          <input
            type="text"
            placeholder="Search in French or English..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 40 }}
          />
        </div>

        {/* Search results */}
        {search.length > 1 && (
          <>
            {searchResults.length === 0 && dictSearchResults.length === 0 ? (
              <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)", fontSize: 14 }}>
                No results — add it yourself in the Words tab!
              </div>
            ) : (
              <>
                {searchResults.map((p) => (
                  <PhraseRow key={p.id} phrase={p} starred={starred.has(p.id)} onStar={() => toggleStar(p.id)} />
                ))}
                {dictSearchResults.length > 0 && (
                  <>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", margin: "18px 0 2px" }}>
                      📕 From the dictionary — tap + to learn
                    </div>
                    {dictSearchResults.map((d) => (
                      <DictRow key={d.id} entry={d} included={false} onToggle={() => toggleInclude(d.id)} />
                    ))}
                  </>
                )}
              </>
            )}
          </>
        )}

        {/* Tabs + content (hidden while searching) */}
        {search.length <= 1 && (
          <>
            <div
              style={{
                display: "flex",
                background: "var(--surface)",
                borderRadius: 10,
                padding: 4,
                marginBottom: 24,
              }}
            >
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  style={{
                    flex: 1,
                    padding: "8px 2px",
                    border: "none",
                    background: tab === t.id ? "var(--bg)" : "transparent",
                    color: tab === t.id ? "var(--text)" : "var(--text-secondary)",
                    borderRadius: 7,
                    fontSize: 12,
                    fontWeight: tab === t.id ? 600 : 400,
                    boxShadow: tab === t.id ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ fontSize: 15, marginBottom: 1 }}>{t.icon}</div>
                  {t.label}
                </button>
              ))}
            </div>

            {/* Persisted data loads after mount; keys force a fresh queue once it's in. */}
            {!hydrated ? (
              <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)", fontSize: 14 }}>
                Loading…
              </div>
            ) : (
              <>
                {tab === "review" && (
                  <ReviewTab
                    allCards={allCards}
                    srs={srs}
                    onGrade={gradeCard}
                    starred={starred}
                    toggleStar={toggleStar}
                  />
                )}

                {tab === "phrases" && (
                  <>
                    <CategoryPills
                      activeCat={cat}
                      onSelect={setCat}
                      hiddenIds={[
                        ...(customWords.length === 0 ? ["custom"] : []),
                        ...(included.size === 0 ? ["dict"] : []),
                      ]}
                    />
                    {browsePhrases.length === 0 ? (
                      <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)", fontSize: 14 }}>
                        Nothing here yet.
                      </div>
                    ) : (
                      browsePhrases.map((p) => (
                        <PhraseRow
                          key={p.id}
                          phrase={p}
                          starred={starred.has(p.id)}
                          onStar={() => toggleStar(p.id)}
                          onDelete={
                            String(p.id).startsWith("c_")
                              ? () => deleteWord(p.id)
                              : String(p.id).startsWith("d_")
                              ? () => toggleInclude(p.id)
                              : undefined
                          }
                        />
                      ))
                    )}
                  </>
                )}

                {tab === "practice" && (
                  <PracticeTab allCards={allCards} srs={srs} onGrade={gradeCard} />
                )}

                {tab === "words" && (
                  <MyWordsTab
                    customWords={customWords}
                    onAdd={addWord}
                    onUpdate={updateWord}
                    onDelete={deleteWord}
                    starred={starred}
                    toggleStar={toggleStar}
                  />
                )}

                {tab === "dict" && (
                  <DictionaryTab
                    included={included}
                    onToggle={toggleInclude}
                    onIncludeMany={includeMany}
                  />
                )}

                {tab === "guide" && <GuideTab />}
              </>
            )}
          </>
        )}
      </div>
    </>
  );
}
