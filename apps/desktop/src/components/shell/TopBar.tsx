import { useAppStore } from "../../store/useAppStore";
import { formatDatePt, todayIso } from "../../lib/settings";

export function TopBar() {
  const togglePanel = useAppStore((s) => s.togglePanel);
  const panelOpen = useAppStore((s) => s.panelOpen);
  const syncStatus = useAppStore((s) => s.syncStatus);
  const refreshVault = useAppStore((s) => s.refreshVault);
  const view = useAppStore((s) => s.view);

  const titles: Record<string, string> = {
    cronograma: "Cronograma",
    calendario: "Calendário",
    hoje: "Hoje",
    projetos: "Projetos",
    "projeto-detalhe": "Detalhe do projeto",
    config: "Configurações",
  };

  return (
    <header className="topbar">
      <div>
        <div style={{ fontWeight: 600 }}>{titles[view] ?? "FlowDay"}</div>
        <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>
          {formatDatePt(todayIso())}
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <span
          className={`badge badge-${syncStatus === "ok" ? "ok" : syncStatus === "syncing" ? "sync" : "err"}`}
        >
          {syncStatus === "ok"
            ? "Sincronizado"
            : syncStatus === "syncing"
              ? "Sincronizando…"
              : "Erro sync"}
        </span>
        <button className="btn btn-secondary" onClick={() => refreshVault()}>
          Sync
        </button>
        <button className="btn btn-secondary" onClick={togglePanel}>
          {panelOpen ? "›" : "‹"} Painel
        </button>
      </div>
    </header>
  );
}
