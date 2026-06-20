import { projectColor } from "@flowday/ui-tokens";

import { useAppStore } from "../store/useAppStore";
import { getMilestones, groupTasksByProject } from "../lib/vault-client";
import { startOfWeek, todayIso, weekDays } from "../lib/settings";

export function CronogramaPage() {
  const notes = useAppStore((s) => s.notes);
  const config = useAppStore((s) => s.config);
  const selectTask = useAppStore((s) => s.selectTask);
  const openLousa = useAppStore((s) => s.openLousa);

  const byProject = groupTasksByProject(notes);
  const marcos = getMilestones(notes);
  const weekStart = startOfWeek(todayIso());
  const days = weekDays(weekStart);
  const today = todayIso();

  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <strong>Nenhuma task no vault</strong>
        <p>Crie tasks na Lousa ou importe dailies existentes.</p>
      </div>
    );
  }

  return (
    <div className="timeline-grid">
      <div style={{ display: "grid", gridTemplateColumns: "140px repeat(7, 1fr)", gap: 8, fontSize: 11, color: "var(--text-muted)" }}>
        <div />
        {days.map((d) => (
          <div key={d}>{d.slice(8)}</div>
        ))}
      </div>
      {[...byProject.entries()].map(([slug, tasks], idx) => {
        const proj = config?.projects.find((p) => p.slug === slug);
        const color = proj?.color ?? projectColor(slug, idx);
        const widthPct = Math.min(100, 20 + tasks.length * 15);
        return (
          <div key={slug} className="timeline-row">
            <button
              className="nav-item"
              style={{ padding: "6px 8px" }}
              onClick={() => openLousa(slug)}
            >
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
              {proj?.name ?? slug}
            </button>
            <div className="timeline-track">
              <div
                className="timeline-bar"
                style={{
                  left: "8%",
                  width: `${widthPct * 0.7}%`,
                  background: color,
                }}
                onClick={() => tasks[0] && selectTask(tasks[0])}
              >
                {tasks.length} pendente{tasks.length !== 1 ? "s" : ""}
              </div>
              <div className="timeline-today" style={{ left: `${((days.indexOf(today) + 0.5) / 7) * 100}%` }} />
              {marcos
                .filter((m) => m.projectSlugs.includes(slug) && m.dueDate)
                .map((m) => {
                  const dayIdx = days.indexOf(m.dueDate!);
                  if (dayIdx < 0) return null;
                  return (
                    <div
                      key={m.id ?? m.title}
                      title={m.title}
                      style={{
                        position: "absolute",
                        left: `${((dayIdx + 0.5) / 7) * 100}%`,
                        top: 4,
                        color,
                        fontSize: 16,
                      }}
                    >
                      ◆
                    </div>
                  );
                })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
