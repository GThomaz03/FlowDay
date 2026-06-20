import { useMemo, useState } from "react";

import { useAppStore } from "../store/useAppStore";
import { todayIso } from "../lib/settings";

export function CalendarioPage() {
  const notes = useAppStore((s) => s.notes);
  const config = useAppStore((s) => s.config);
  const [selected, setSelected] = useState(todayIso());

  const today = todayIso();
  const year = Number(selected.slice(0, 4));
  const month = Number(selected.slice(5, 7)) - 1;

  const cells = useMemo(() => {
    const first = new Date(year, month, 1);
    const startPad = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const result: Array<{ iso: string | null; day: number | null }> = [];
    for (let i = 0; i < startPad; i++) result.push({ iso: null, day: null });
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      result.push({ iso, day: d });
    }
    return result;
  }, [year, month]);

  const tasksOnDay = notes.find((n) => n.date === selected)?.tasks ?? [];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20 }}>
      <div>
        <h2 style={{ marginTop: 0 }}>
          {new Date(year, month, 1).toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}
        </h2>
        <div className="cal-grid">
          {["S", "T", "Q", "Q", "S", "S", "D"].map((d) => (
            <div key={d} style={{ textAlign: "center", color: "var(--text-muted)", fontSize: 11 }}>
              {d}
            </div>
          ))}
          {cells.map((cell, i) => (
            <button
              key={i}
              className={`cal-cell ${cell.iso === today ? "today" : ""}`}
              disabled={!cell.iso}
              onClick={() => cell.iso && setSelected(cell.iso)}
              style={{
                border: cell.iso === selected ? "1px solid var(--accent)" : undefined,
                cursor: cell.iso ? "pointer" : "default",
              }}
            >
              {cell.day}
            </button>
          ))}
        </div>
        <section style={{ marginTop: 24 }}>
          <h3 style={{ fontSize: 14 }}>Período por projeto (hoje → apresentação)</h3>
          {config?.projects.map((p) => (
            <div key={p.slug} style={{ marginTop: 8 }}>
              <div style={{ fontSize: 12, marginBottom: 4 }}>{p.name}</div>
              <div
                style={{
                  height: 8,
                  borderRadius: 4,
                  background: `linear-gradient(90deg, ${p.color} 0%, ${p.color}55 100%)`,
                }}
              />
            </div>
          ))}
        </section>
      </div>
      <aside className="panel" style={{ width: "auto", borderRadius: 8 }}>
        <strong>{selected}</strong>
        {tasksOnDay.length === 0 ? (
          <p style={{ color: "var(--text-muted)", fontSize: 12 }}>Sem tasks neste dia.</p>
        ) : (
          tasksOnDay.map((t) => <div key={t.id ?? t.title}>{t.title}</div>)
        )}
      </aside>
    </div>
  );
}
