import { useEffect } from "react";

import { useAppStore } from "./store/useAppStore";
import { Sidebar } from "./components/shell/Sidebar";
import { TopBar } from "./components/shell/TopBar";
import { ContextPanel } from "./components/shell/ContextPanel";
import { Modals } from "./components/modals/Modals";
import { OnboardingPage } from "./pages/OnboardingPage";
import { CronogramaPage } from "./pages/CronogramaPage";
import { HojePage } from "./pages/HojePage";
import { CalendarioPage } from "./pages/CalendarioPage";
import { ProjetosPage } from "./pages/ProjetosPage";
import { ProjetoDetalhePage } from "./pages/ProjetoDetalhePage";
import { ConfigPage } from "./pages/ConfigPage";

function MainContent() {
  const view = useAppStore((s) => s.view);
  const syncError = useAppStore((s) => s.syncError);
  const settings = useAppStore((s) => s.settings);

  if (!settings.vaultPath && !settings.onboardingComplete) {
    return (
      <div className="empty-state">
        <strong>Vault desconectado</strong>
        <p>Configure o vault em Configurações ou refaça o onboarding.</p>
      </div>
    );
  }

  return (
    <>
      {syncError && <div className="banner-error">{syncError}</div>}
      {view === "cronograma" && <CronogramaPage />}
      {view === "hoje" && <HojePage />}
      {view === "calendario" && <CalendarioPage />}
      {view === "projetos" && <ProjetosPage />}
      {view === "projeto-detalhe" && <ProjetoDetalhePage />}
      {view === "config" && <ConfigPage />}
    </>
  );
}

export default function App() {
  const init = useAppStore((s) => s.init);
  const refreshVault = useAppStore((s) => s.refreshVault);
  const settings = useAppStore((s) => s.settings);
  const onboardingComplete = settings.onboardingComplete;

  useEffect(() => {
    void init();
  }, [init]);

  useEffect(() => {
    if (!settings.vaultPath || !onboardingComplete) return;
    const id = window.setInterval(() => {
      void refreshVault();
    }, 5000);
    return () => window.clearInterval(id);
  }, [settings.vaultPath, onboardingComplete, refreshVault]);

  if (!onboardingComplete) {
    return <OnboardingPage />;
  }

  return (
    <>
      <div className="app-shell">
        <div className="titlebar">
          <span>FlowDay</span>
          <button className="btn btn-secondary" onClick={() => useAppStore.getState().setModal("novo-marco")}>
            + Marco
          </button>
        </div>
        <div className="body-row">
          <Sidebar />
          <div className="main-area">
            <TopBar />
            <div className="content">
              <MainContent />
            </div>
          </div>
          <ContextPanel />
        </div>
      </div>
      <Modals />
    </>
  );
}
