import type {
  DailyNote,
  FlowDayConfig,
  FlowDayIndex,
  LousaBlock,
  ParsedTask,
} from "@flowday/parser";
import {
  generalPendingTasks,
  milestones,
  pendingByProject,
  pendingTasks,
} from "@flowday/parser";
import { VaultService, type SyncResult } from "@flowday/core";

import { tauriFs } from "./tauri-fs";
import { todayIso } from "./settings";

let service: VaultService | null = null;

export function getVaultService(vaultPath: string): VaultService {
  if (!service || (service as unknown as { vaultPath?: string }).vaultPath !== vaultPath) {
    service = new VaultService(vaultPath, tauriFs);
  }
  return service;
}

export async function syncVault(vaultPath: string, today = todayIso()): Promise<SyncResult> {
  return getVaultService(vaultPath).sync(today);
}

export async function loadVaultData(vaultPath: string) {
  const svc = getVaultService(vaultPath);
  const [notes, config, sync] = await Promise.all([
    svc.loadNotes(),
    svc.getConfig(),
    svc.sync(todayIso()),
  ]);
  return { notes, config, index: sync.index, rolloverCount: sync.rolloverCount };
}

export async function toggleTaskDone(
  vaultPath: string,
  taskId: string,
  done: boolean,
  date: string,
): Promise<SyncResult> {
  await getVaultService(vaultPath).toggleTask(taskId, done, date);
  return syncVault(vaultPath);
}

export async function saveLousaBlocks(
  vaultPath: string,
  projectSlug: string,
  blocks: LousaBlock[],
  today = todayIso(),
): Promise<SyncResult> {
  await getVaultService(vaultPath).saveLousa(projectSlug, blocks, today);
  return syncVault(vaultPath);
}

export async function saveVaultConfig(
  vaultPath: string,
  config: FlowDayConfig,
): Promise<void> {
  await getVaultService(vaultPath).setConfig(config);
}

export function groupTasksByProject(notes: DailyNote[]) {
  return pendingByProject(notes);
}

export function getGeneralTasks(notes: DailyNote[]): ParsedTask[] {
  return generalPendingTasks(notes);
}

export function getAllPending(notes: DailyNote[]): ParsedTask[] {
  return pendingTasks(notes);
}

export function getMilestones(notes: DailyNote[]): ParsedTask[] {
  return milestones(notes);
}

export type VaultData = {
  notes: DailyNote[];
  config: FlowDayConfig;
  index: FlowDayIndex;
  rolloverCount: number;
};
