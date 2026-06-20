import { useAppStore } from "../store/useAppStore";

export function ConfigPage() {
  const settings = useAppStore((s) => s.settings);
  const config = useAppStore((s) => s.config);
  const syncStatus = useAppStore((s) => s.syncStatus);
  const syncError = useAppStore((s) => s.syncError);

  return (
    <div style={{ maxWidth: 560 }}>
      <h2>Configurações</h2>
      <div style={{ background: "var(--bg-surface)", padding: 16, borderRadius: 8, marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>Vault Obsidian</div>
        <div>{settings.vaultPath ?? "Não configurado"}</div>
      </div>
      <div style={{ background: "var(--bg-surface)", padding: 16, borderRadius: 8, marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>Pasta dailies</div>
        <div>{config?.dailiesFolder ?? "—"}</div>
      </div>
      <div style={{ background: "var(--bg-surface)", padding: 16, borderRadius: 8, marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>Sync</div>
        <div>
          Status: {syncStatus}
          {syncError && ` — ${syncError}`}
        </div>
      </div>
      <div style={{ background: "var(--bg-surface)", padding: 16, borderRadius: 8 }}>
        <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>Sobre</div>
        <div>FlowDay v0.1.0 · MVP portable</div>
      </div>
    </div>
  );
}
