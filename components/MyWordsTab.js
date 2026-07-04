import { useState } from "react";
import { categories } from "../data/phrases";
import PhraseRow from "./PhraseRow";

const EMPTY = { fr: "", en: "", ph: "", cat: "custom" };

export default function MyWordsTab({ customWords, onAdd, onUpdate, onDelete, starred, toggleStar }) {
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [saved, setSaved] = useState(false);

  const canSave = form.fr.trim() && form.en.trim();

  const submit = () => {
    if (!canSave) return;
    const word = {
      fr: form.fr.trim(),
      en: form.en.trim(),
      ph: form.ph.trim() || form.fr.trim().toLowerCase(),
      cat: form.cat,
    };
    if (editingId) {
      onUpdate(editingId, word);
      setEditingId(null);
    } else {
      onAdd(word);
    }
    setForm(EMPTY);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const startEdit = (w) => {
    setEditingId(w.id);
    setForm({ fr: w.fr, en: w.en, ph: w.ph || "", cat: w.cat });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const field = (label, key, placeholder) => (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 4 }}>
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        autoCapitalize="none"
        autoCorrect="off"
      />
    </div>
  );

  return (
    <>
      <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 16, lineHeight: 1.6 }}>
        Heard a new word on the road? Add it here — it joins your flashcard reviews and spelling practice automatically.
      </p>

      {field("French *", "fr", "e.g. la boulangerie")}
      {field("English *", "en", "e.g. the bakery")}
      {field("Pronunciation (optional)", "ph", "e.g. boo-lahn-zhuh-ree")}

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 4 }}>
          Category
        </label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {categories
            .filter((c) => c.id !== "all")
            .map((c) => {
              const active = form.cat === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setForm((f) => ({ ...f, cat: c.id }))}
                  style={{
                    padding: "5px 12px",
                    border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
                    background: active ? "var(--accent-bg)" : "transparent",
                    color: active ? "var(--accent-text)" : "var(--text-secondary)",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {c.icon} {c.label}
                </button>
              );
            })}
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
        <button
          onClick={submit}
          disabled={!canSave}
          style={{
            flex: 1,
            padding: "12px",
            border: "none",
            background: "var(--accent)",
            color: "#fff",
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 600,
            opacity: canSave ? 1 : 0.5,
          }}
        >
          {saved ? "✓ Saved!" : editingId ? "Update word" : "+ Add to my vocabulary"}
        </button>
        {editingId && (
          <button
            onClick={() => { setEditingId(null); setForm(EMPTY); }}
            style={{ padding: "12px 16px", border: "1px solid var(--border)", background: "transparent", color: "var(--text-secondary)", borderRadius: 10, fontSize: 14 }}
          >
            Cancel
          </button>
        )}
      </div>

      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>
        My words ({customWords.length})
      </div>
      {customWords.length === 0 ? (
        <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-muted)", fontSize: 14 }}>
          No words yet — add your first one above.
        </div>
      ) : (
        customWords.map((w) => (
          <div key={w.id} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div style={{ flex: 1 }}>
              <PhraseRow
                phrase={w}
                starred={starred.has(w.id)}
                onStar={() => toggleStar(w.id)}
                onDelete={() => onDelete(w.id)}
              />
            </div>
            <button
              onClick={() => startEdit(w)}
              aria-label="Edit word"
              style={{ background: "none", border: "none", fontSize: 15, padding: "2px 4px", color: "var(--text-muted)" }}
            >
              ✏️
            </button>
          </div>
        ))
      )}
    </>
  );
}
