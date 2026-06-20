import type { ViewId } from "../../store/useAppStore";
import { useAppStore } from "../../store/useAppStore";

const NAV: { id: ViewId; label: string }[] = [
  { id: "cronograma", label: "Cronograma" },
  { id: "calendario", label: "Calendário" },
  { id: "hoje", label: "Hoje" },
  { id: "projetos", label: "Projetos" },
];

export function Sidebar() {
  const view = useAppStore((s) => s.view);
  const setView = useAppStore((s) => s.setView);
  const config = useAppStore((s) => s.config);
  const openLousa = useAppStore((s) => s.openLousa);
  const selectProject = useAppStore((s) => s.selectProject);

  return (
    <aside className="sidebar">
      <strong style={{ padding: "4px 12px", marginBottom: 8 }}>FlowDay</strong>
      {NAV.map((item) => (
        <button
          key={item.id}
          className={`nav-item ${view === item.id || (view === "projeto-detalhe" && item.id === "projetos") ? "active" : ""}`}
          onClick={() => setView(item.id)}
        >
          {item.label}
        </button>
      ))}
      <div style={{ margin: "12px 0 4px", padding: "0 12px", fontSize: 11, color: "var(--text-muted)" }}>
        PROJETOS
      </div>
      {config?.projects.map((p) => (
        <button
          key={p.slug}
          className="nav-item"
          onClick={() => {
            selectProject(p.slug);
            openLousa(p.slug);
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: p.color,
              flexShrink: 0,
            }}
          />
          {p.name}
        </button>
      ))}
      <button className="nav-item" onClick={() => useAppStore.getState().setModal("novo-projeto")}>
        + Novo projeto
      </button>
      <div style={{ flex: 1 }} />
      <button
        className={`nav-item ${view === "config" ? "active" : ""}`}
        onClick={() => setView("config")}
      >
        Configurações
      </button>
    </aside>
  );
}
