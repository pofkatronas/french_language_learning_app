import { categories } from "../data/phrases";

export default function CategoryPills({ activeCat, onSelect, hiddenIds = [] }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        overflowX: "auto",
        paddingBottom: 4,
        marginBottom: 20,
        WebkitOverflowScrolling: "touch",
        scrollbarWidth: "none",
      }}
    >
      {categories
        .filter((c) => !hiddenIds.includes(c.id))
        .map((c) => {
          const active = activeCat === c.id;
          return (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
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
              {c.icon} {c.label}
            </button>
          );
        })}
    </div>
  );
}
