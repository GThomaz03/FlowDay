import { useAppStore } from "../store/useAppStore";
import { getGeneralTasks, groupTasksByProject } from "../lib/vault-client";
import { formatDatePt, todayIso } from "../lib/settings";

export function HojePage() {
  const notes = useAppStore((s) => s.notes);
  const config = useAppStore((s) => s.config);
  const selectTask = useAppStore((s) => s.selectTask);
  const toggleDone = useAppStore((s) => s.toggleDone);

  const today = todayIso();
  const todayNote = notes.find((n) => n.date === today);
  const byProject = groupTasksByProject(notes);
  const general = getGeneralTasks(notes);

  const hasAny =
    (todayNote?.tasks.length ?? 0) > 0 || byProject.size > 0 || general.length > 0;

  if (!hasAny) {
    return (
      <div className="empty-state">
        <strong>Nenhuma task hoje</strong>
        <p>Crie tasks na Lousa ou aguarde o rollover.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ margin: "0 0 16px", fontSize: 18, fontWeight: 600 }}>
        Hoje · {formatDatePt(today)}
      </h2>
      {[...byProject.entries()].map(([slug, tasks]) => {
        const proj = config?.projects.find((p) => p.slug === slug);
        return (
          <section key={slug} style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 8 }}>
              #projeto/{slug}
              {proj ? ` · ${proj.name}` : ""} · {tasks.length} task(s)
            </div>
            {tasks.map((task) => (
              <div key={task.id ?? task.title} className="task-row">
                <input
                  type="checkbox"
                  checked={task.status === "done"}
                  onChange={() => toggleDone(task)}
                />
                <button
                  style={{ textAlign: "left", flex: 1 }}
                  onClick={() => selectTask(task)}
                >
                  {task.title}
                  {task.dueDate && (
                    <span style={{ color: "var(--text-muted)", marginLeft: 8 }}>
                      {task.dueDate}
                    </span>
                  )}
                </button>
              </div>
            ))}
          </section>
        );
      })}
      {general.length > 0 && (
        <section>
          <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 8 }}>
            Geral · {general.length} task(s)
          </div>
          {general.map((task) => (
            <div key={task.id ?? task.title} className="task-row">
              <input type="checkbox" onChange={() => toggleDone(task)} />
              <span>{task.title}</span>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
