import { useAppStore } from "../store/useAppStore";
import { groupTasksByProject } from "../lib/vault-client";

export function ProjetosPage() {
  const config = useAppStore((s) => s.config);
  const notes = useAppStore((s) => s.notes);
  const selectProject = useAppStore((s) => s.selectProject);
  const openLousa = useAppStore((s) => s.openLousa);
  const setModal = useAppStore((s) => s.setModal);
  const byProject = groupTasksByProject(notes);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>Projetos</h2>
        <button className="btn btn-primary" onClick={() => setModal("novo-projeto")}>
          + Novo projeto
        </button>
      </div>
      {config?.projects.map((p) => (
        <div
          key={p.slug}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 16px",
            background: "var(--bg-surface)",
            borderRadius: 8,
            marginBottom: 8,
          }}
        >
          <button
            onClick={() => selectProject(p.slug)}
            style={{ display: "flex", alignItems: "center", gap: 10 }}
          >
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: p.color }} />
            <strong>{p.name}</strong>
          </button>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>
              {byProject.get(p.slug)?.length ?? 0} pendentes
            </span>
            <button className="btn btn-secondary" onClick={() => openLousa(p.slug)}>
              Abrir Lousa
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
