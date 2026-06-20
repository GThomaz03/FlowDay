import { useState } from "react";
import { open } from "@tauri-apps/plugin-dialog";

import type { FlowDayConfig } from "@flowday/parser";
import { projectColors } from "@flowday/ui-tokens";

import { useAppStore } from "../store/useAppStore";

const STEPS = ["Vault", "Dailies", "Primeiro projeto"];

export function OnboardingPage() {
  const step = useAppStore((s) => s.onboardingStep);
  const setStep = useAppStore((s) => s.setOnboardingStep);
  const complete = useAppStore((s) => s.completeOnboarding);

  const [vaultPath, setVaultPath] = useState("");
  const [dailiesFolder, setDailiesFolder] = useState("Diário de atividades");
  const [projectName, setProjectName] = useState("Cliente Alpha");
  const [projectSlug, setProjectSlug] = useState("cliente-alpha");
  const [projectColor, setProjectColor] = useState<string>(projectColors[0]);

  async function pickVault() {
    const selected = await open({ directory: true, multiple: false });
    if (typeof selected === "string") setVaultPath(selected);
  }

  async function finish() {
    const config: FlowDayConfig = {
      version: 1,
      dailiesFolder,
      projects: [{ name: projectName, slug: projectSlug, color: projectColor }],
    };
    await complete(vaultPath, config);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div className="modal" style={{ width: 520 }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>Bem-vindo ao FlowDay</h1>
        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          {STEPS.map((label, i) => (
            <span
              key={label}
              style={{
                fontSize: 11,
                padding: "4px 8px",
                borderRadius: 8,
                background: i === step ? "var(--accent)" : "var(--bg-elevated)",
                color: i === step ? "white" : "var(--text-secondary)",
              }}
            >
              {i + 1}. {label}
            </span>
          ))}
        </div>

        {step === 0 && (
          <>
            <p style={{ color: "var(--text-secondary)", margin: 0 }}>
              Selecione a pasta do vault Obsidian.
            </p>
            <div className="field">
              <label>Caminho do vault</label>
              <input readOnly value={vaultPath} placeholder="Nenhuma pasta selecionada" />
            </div>
            <button className="btn btn-secondary" onClick={pickVault}>
              Escolher pasta…
            </button>
          </>
        )}

        {step === 1 && (
          <>
            <p style={{ color: "var(--text-secondary)", margin: 0 }}>
              Onde ficam suas daily notes?
            </p>
            <div className="field">
              <label>Pasta (relativa ao vault)</label>
              <input
                value={dailiesFolder}
                onChange={(e) => setDailiesFolder(e.target.value)}
              />
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <p style={{ color: "var(--text-secondary)", margin: 0 }}>
              Crie seu primeiro projeto.
            </p>
            <div className="field">
              <label>Nome</label>
              <input value={projectName} onChange={(e) => setProjectName(e.target.value)} />
            </div>
            <div className="field">
              <label>Slug</label>
              <input value={projectSlug} onChange={(e) => setProjectSlug(e.target.value)} />
            </div>
            <div className="field">
              <label>Cor</label>
              <input type="color" value={projectColor} onChange={(e) => setProjectColor(e.target.value)} />
            </div>
          </>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          <button
            className="btn btn-secondary"
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
          >
            Voltar
          </button>
          {step < 2 ? (
            <button
              className="btn btn-primary"
              disabled={step === 0 && !vaultPath}
              onClick={() => setStep(step + 1)}
            >
              Continuar
            </button>
          ) : (
            <button className="btn btn-primary" onClick={finish}>
              Concluir
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
