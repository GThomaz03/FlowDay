import { create } from "zustand";

import type {
  FlowDayConfig,
  FlowDayIndex,
  LousaBlock,
  LousaTaskBlock,
  ParsedTask,
} from "@flowday/parser";
import type { DailyNote } from "@flowday/parser";
import type { SyncStatus } from "@flowday/core";

import {
  loadVaultData,
  saveLousaBlocks,
  saveVaultConfig,
  syncVault,
  toggleTaskDone,
} from "../lib/vault-client";
import { loadSettings, saveSettings } from "../lib/settings";

export type ViewId =
  | "cronograma"
  | "calendario"
  | "hoje"
  | "projetos"
  | "projeto-detalhe"
  | "config";

interface AppState {
  settings: { vaultPath: string | null; onboardingComplete: boolean };
  view: ViewId;
  panelOpen: boolean;
  lousaOpen: boolean;
  lousaProjectSlug: string | null;
  lousaBlocks: LousaTaskBlock[];
  selectedProjectSlug: string | null;
  selectedTask: ParsedTask | null;
  notes: DailyNote[];
  config: FlowDayConfig | null;
  index: FlowDayIndex | null;
  syncStatus: SyncStatus;
  syncError: string | null;
  onboardingStep: number;
  modal: "novo-projeto" | "novo-marco" | null;
  init: () => Promise<void>;
  setView: (view: ViewId) => void;
  togglePanel: () => void;
  completeOnboarding: (vaultPath: string, config: FlowDayConfig) => Promise<void>;
  refreshVault: () => Promise<void>;
  openLousa: (slug: string) => void;
  closeLousa: () => void;
  setLousaBlocks: (blocks: LousaTaskBlock[]) => void;
  saveLousa: () => Promise<void>;
  selectProject: (slug: string | null) => void;
  selectTask: (task: ParsedTask | null) => void;
  toggleDone: (task: ParsedTask) => Promise<void>;
  setModal: (modal: AppState["modal"]) => void;
  addProject: (name: string, slug: string, color: string) => Promise<void>;
  addMarco: (slug: string, title: string, date: string) => Promise<void>;
  setOnboardingStep: (step: number) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  settings: { vaultPath: null, onboardingComplete: false },
  view: "cronograma",
  panelOpen: true,
  lousaOpen: false,
  lousaProjectSlug: null,
  lousaBlocks: [{ type: "task", title: "", id: null, subNotes: [] }],
  selectedProjectSlug: null,
  selectedTask: null,
  notes: [],
  config: null,
  index: null,
  syncStatus: "ok",
  syncError: null,
  onboardingStep: 0,
  modal: null,

  init: async () => {
    const settings = await loadSettings();
    set({ settings });
    if (settings.vaultPath && settings.onboardingComplete) {
      await get().refreshVault();
    }
  },

  setView: (view) => set({ view }),

  togglePanel: () => set((s) => ({ panelOpen: !s.panelOpen })),

  completeOnboarding: async (vaultPath, config) => {
    await saveVaultConfig(vaultPath, config);
    const settings = { vaultPath, onboardingComplete: true };
    await saveSettings(settings);
    set({ settings, onboardingStep: 0 });
    await get().refreshVault();
  },

  refreshVault: async () => {
    const { settings } = get();
    if (!settings.vaultPath) return;
    set({ syncStatus: "syncing", syncError: null });
    try {
      const data = await loadVaultData(settings.vaultPath);
      set({
        notes: data.notes,
        config: data.config,
        index: data.index,
        syncStatus: "ok",
        syncError: null,
      });
    } catch (err) {
      set({
        syncStatus: "error",
        syncError: err instanceof Error ? err.message : String(err),
      });
    }
  },

  openLousa: (slug) =>
    set({
      lousaOpen: true,
      lousaProjectSlug: slug,
      panelOpen: true,
      lousaBlocks: [{ type: "task", title: "", id: null, subNotes: [] }],
    }),

  closeLousa: () => set({ lousaOpen: false, lousaProjectSlug: null }),

  setLousaBlocks: (blocks) => set({ lousaBlocks: blocks }),

  saveLousa: async () => {
    const { settings, lousaProjectSlug, lousaBlocks } = get();
    if (!settings.vaultPath || !lousaProjectSlug) return;
    set({ syncStatus: "syncing" });
    const blocks: LousaBlock[] = lousaBlocks.filter((b) => b.title.trim());
    await saveLousaBlocks(settings.vaultPath, lousaProjectSlug, blocks);
    await get().refreshVault();
    set({ lousaOpen: false, syncStatus: "ok" });
  },

  selectProject: (slug) =>
    set({ selectedProjectSlug: slug, view: slug ? "projeto-detalhe" : "projetos" }),

  selectTask: (task) => set({ selectedTask: task }),

  toggleDone: async (task) => {
    const { settings } = get();
    if (!settings.vaultPath || !task.id) return;
    const done = task.status !== "done";
    await toggleTaskDone(settings.vaultPath, task.id, done, task.sourceDate);
    await get().refreshVault();
  },

  setModal: (modal) => set({ modal }),

  addProject: async (name, slug, color) => {
    const { settings, config } = get();
    if (!settings.vaultPath || !config) return;
    const next = {
      ...config,
      projects: [...config.projects, { name, slug, color }],
    };
    await saveVaultConfig(settings.vaultPath, next);
    set({ config: next, modal: null });
  },

  addMarco: async (slug, title, date) => {
    const { settings } = get();
    if (!settings.vaultPath) return;
    const blocks: LousaBlock[] = [
      {
        type: "task",
        title,
        id: null,
        subNotes: [],
        isMilestone: true,
        dueDate: date,
      },
    ];
    await saveLousaBlocks(settings.vaultPath, slug, blocks);
    await get().refreshVault();
    set({ modal: null });
  },

  setOnboardingStep: (step) => set({ onboardingStep: step }),
}));

export async function resyncNow() {
  const { settings } = useAppStore.getState();
  if (!settings.vaultPath) return;
  setSyncing();
  try {
    await syncVault(settings.vaultPath);
    await useAppStore.getState().refreshVault();
  } catch (err) {
    useAppStore.setState({
      syncStatus: "error",
      syncError: err instanceof Error ? err.message : String(err),
    });
  }
}

function setSyncing() {
  useAppStore.setState({ syncStatus: "syncing" });
}
