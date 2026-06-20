import { useAppStore } from "../../store/useAppStore";
import { LousaEditor } from "../lousa/LousaEditor";

export function ContextPanel() {
  const panelOpen = useAppStore((s) => s.panelOpen);
  const lousaOpen = useAppStore((s) => s.lousaOpen);
  const selectedTask = useAppStore((s) => s.selectedTask);
  const toggleDone = useAppStore((s) => s.toggleDone);

  if (!panelOpen) return null;

  return (
    <aside className="panel">
      {lousaOpen ? (
        <LousaEditor />
      ) : selectedTask ? (
        <>
          <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>Task selecionada</div>
          <strong>{selectedTask.title}</strong>
          {selectedTask.id && (
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>^{selectedTask.id}</div>
          )}
          {selectedTask.dueDate && (
            <div style={{ fontSize: 12 }}>Alvo: {selectedTask.dueDate}</div>
          )}
          {selectedTask.status !== "done" && (
            <button className="btn btn-secondary" onClick={() => toggleDone(selectedTask)}>
              Marcar concluída
            </button>
          )}
        </>
      ) : (
        <div style={{ color: "var(--text-muted)", fontSize: 12 }}>
          Selecione uma task ou abra a Lousa de um projeto.
        </div>
      )}
    </aside>
  );
}
