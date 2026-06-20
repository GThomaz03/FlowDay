import type {
  DailyNote,
  FlowDayIndex,
  LousaBlock,
} from "@flowday/parser";
import {
  appendLousaBlocksToDaily,
  buildIndex,
  parseDailyFileName,
  parseDailyNote,
  rolloverToToday,
  toggleTaskInDaily,
} from "@flowday/parser";

import type { FlowDayFs } from "./fs.js";
import { getDailiesDir, loadConfig, saveConfig } from "./config.js";
import { joinPath } from "./path.js";

async function safeWrite(fs: FlowDayFs, filePath: string, content: string) {
  const tmpPath = `${filePath}.tmp`;
  const backupPath = `${filePath}.bak`;
  if (await fs.exists(filePath)) {
    await fs.copyFile(filePath, backupPath);
  }
  await fs.writeFile(tmpPath, content);
  if (await fs.exists(filePath)) {
    await fs.unlink(filePath);
  }
  await fs.rename(tmpPath, filePath);
}

async function loadNotesFromDir(
  fs: FlowDayFs,
  dailiesDir: string,
): Promise<DailyNote[]> {
  const entries = await fs.readDir(dailiesDir);
  const notes: DailyNote[] = [];

  for (const name of entries) {
    const date = parseDailyFileName(name);
    if (!date) continue;
    const content = await fs.readFile(joinPath(dailiesDir, name));
    notes.push(parseDailyNote(date, content));
  }

  return notes.sort((a, b) => a.date.localeCompare(b.date));
}

export type SyncStatus = "ok" | "syncing" | "error";

export interface SyncResult {
  index: FlowDayIndex;
  todayPath: string;
  rolloverCount: number;
  status: SyncStatus;
  error?: string;
}

export class VaultService {
  constructor(
    private readonly vaultPath: string,
    private readonly fs: FlowDayFs,
  ) {}

  async sync(todayDate: string): Promise<SyncResult> {
    try {
      const config = await loadConfig(this.vaultPath, this.fs);
      const dailiesDir = getDailiesDir(this.vaultPath, config);
      const notes = await loadNotesFromDir(this.fs, dailiesDir);
      const todayFile = `${todayDate}.md`;
      const todayPath = joinPath(dailiesDir, todayFile);
      const todayEntry = notes.find((n) => n.date === todayDate);
      const todayContent = todayEntry?.content ?? "";

      const rollover = rolloverToToday(todayDate, todayContent, notes);
      if (rollover.inserted.length > 0) {
        await safeWrite(this.fs, todayPath, rollover.content);
      }

      const refreshed = await loadNotesFromDir(this.fs, dailiesDir);
      const index = buildIndex(this.vaultPath, config.dailiesFolder, refreshed);
      await this.writeIndex(index);
      return {
        index,
        todayPath,
        rolloverCount: rollover.inserted.length,
        status: "ok",
      };
    } catch (err) {
      return {
        index: emptyIndex(this.vaultPath),
        todayPath: "",
        rolloverCount: 0,
        status: "error",
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  private async writeIndex(index: FlowDayIndex): Promise<void> {
    const dir = joinPath(this.vaultPath, ".flowday");
    await this.fs.mkdir(dir);
    await safeWrite(
      this.fs,
      joinPath(dir, "index.json"),
      `${JSON.stringify(index, null, 2)}\n`,
    );
  }

  async toggleTask(taskId: string, done: boolean, date: string): Promise<void> {
    const config = await loadConfig(this.vaultPath, this.fs);
    const filePath = joinPath(getDailiesDir(this.vaultPath, config), `${date}.md`);
    const content = await this.fs.readFile(filePath);
    const updated = toggleTaskInDaily(content, taskId, done);
    await safeWrite(this.fs, filePath, updated);
    await this.sync(date);
  }

  async saveLousa(
    projectSlug: string,
    blocks: LousaBlock[],
    todayDate: string,
  ): Promise<void> {
    const config = await loadConfig(this.vaultPath, this.fs);
    const filePath = joinPath(getDailiesDir(this.vaultPath, config), `${todayDate}.md`);
    const content = (await this.fs.exists(filePath))
      ? await this.fs.readFile(filePath)
      : "";
    const updated = appendLousaBlocksToDaily(todayDate, content, blocks, projectSlug);
    await safeWrite(this.fs, filePath, updated);
    await this.sync(todayDate);
  }

  async loadNotes(): Promise<DailyNote[]> {
    const config = await loadConfig(this.vaultPath, this.fs);
    return loadNotesFromDir(this.fs, getDailiesDir(this.vaultPath, config));
  }

  async getConfig() {
    return loadConfig(this.vaultPath, this.fs);
  }

  async setConfig(config: Parameters<typeof saveConfig>[1]) {
    await saveConfig(this.vaultPath, config, this.fs);
  }
}

function emptyIndex(vaultPath: string): FlowDayIndex {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    vaultPath,
    dailiesFolder: "",
    tasks: [],
    projects: [],
  };
}
