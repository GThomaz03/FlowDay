import { useState } from "react";

import { useAppStore } from "../store/useAppStore";
import { groupTasksByProject } from "../lib/vault-client";

export function ProjetoDetalhePage() {
  const slug = useAppStore((s) => s.selectedProjectSlug);
  const config = useAppStore((s) => s.config);
  const notes = useAppStore((s) => s.notes);
  const openLousa = useAppStore((s) => s.openLousa);
  const selectTask = useAppStore((s) => s.selectTask);
  const toggleDone = useAppStore((s) => s.toggleDone);
  const [showDone, setShowDone] = useState(false);

  if (!slug) return null;
  const proj = config?.projects.find((p) => p.slug === slug);
  const byProject = groupTasksByProject(notes);
  const tasks = (byProject.get(slug) ?? []).filter((t) => showDone || t.status !== "done");

  const allTasks = notes.flatMap((n) => n.tasks).filter((t) => t.projectSlugs.includes(slug));
  const doneTasks = allTasks.filter((t) => t.status === "done");

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0 }}>{proj?.name ?? slug}</h2>
        <button className="btn btn-primary" onClick={() => openLousa(slug)}>
          Abrir Lousa
        </button>
      </div>
      <label style={{ display: "flex", gap: 8, alignItems: "center", margin: "12px 0", fontSize: 12 }}>
        <input type="checkbox" checked={showDone} onChange={(e) => setShowDone(e.target.checked)} />
        Mostrar concluídas
      </label>
      {tasks.map((task) => (
        <div key={task.id ?? task.title} className="task-row">
          <input type="checkbox" onChange={() => toggleDone(task)} />
          <button onClick={() => selectTask(task)} style={{ textAlign: "left" }}>
            {task.title}
          </button>
        </div>
      ))}
      {tasks.flatMap((t) =>
        t.subNotes.map((s) => (
          <div key={`${t.id}-${s.lineNumber}`} className="sub-note">
            {s.text}
          </div>
        )),
      )}
      {showDone &&
        doneTasks.map((task) => (
          <div key={task.id} className="task-row" style={{ opacity: 0.6 }}>
            <input type="checkbox" checked readOnly />
            <span>{task.title}</span>
          </div>
        ))}
    </div>
  );
}
