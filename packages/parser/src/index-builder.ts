import { readdir, readFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

import type { FlowDayIndex } from "./types.js";
import { collectTasks, parseDailyFileName, parseDailyNote, pendingByProject } from "./parse.js";
import { buildIndex } from "./build-index.js";
import { rolloverToToday } from "./write.js";
import { writeDailyFile } from "./write-node.js";

export { buildIndex } from "./build-index.js";

export async function loadDailyNotesFromDir(
  dailiesDir: string,
): Promise<Array<{ fileName: string; content: string }>> {
  const entries = await readdir(dailiesDir, { withFileTypes: true });
  const files: Array<{ fileName: string; content: string }> = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    if (!parseDailyFileName(entry.name)) continue;
    const content = await readFile(join(dailiesDir, entry.name), "utf8");
    files.push({ fileName: entry.name, content });
  }

  return files.sort((a, b) => a.fileName.localeCompare(b.fileName));
}

export async function syncVault(
  vaultPath: string,
  dailiesFolder: string,
  todayDate: string,
): Promise<{ index: FlowDayIndex; todayPath: string; rolloverCount: number }> {
  const dailiesDir = join(vaultPath, dailiesFolder);
  const files = await loadDailyNotesFromDir(dailiesDir);
  const notes = files.map((f) => {
    const date = parseDailyFileName(f.fileName)!;
    return parseDailyNote(date, f.content);
  });

  const todayFile = `${todayDate}.md`;
  const todayEntry = files.find((f) => f.fileName === todayFile);
  const todayContent = todayEntry?.content ?? "";

  const rollover = rolloverToToday(todayDate, todayContent, notes);

  if (rollover.inserted.length > 0) {
    await writeDailyFile(join(dailiesDir, todayFile), rollover.content);
    const refreshed = await loadDailyNotesFromDir(dailiesDir);
    const refreshedNotes = refreshed.map((f) =>
      parseDailyNote(parseDailyFileName(f.fileName)!, f.content),
    );
    const index = buildIndex(vaultPath, dailiesFolder, refreshedNotes);
    await writeIndex(vaultPath, index);
    return {
      index,
      todayPath: join(dailiesDir, todayFile),
      rolloverCount: rollover.inserted.length,
    };
  }

  const index = buildIndex(vaultPath, dailiesFolder, notes);
  await writeIndex(vaultPath, index);
  return {
    index,
    todayPath: join(dailiesDir, todayFile),
    rolloverCount: 0,
  };
}

export async function writeIndex(
  vaultPath: string,
  index: FlowDayIndex,
): Promise<string> {
  const dir = join(vaultPath, ".flowday");
  await mkdir(dir, { recursive: true });
  const path = join(dir, "index.json");
  await writeDailyFile(path, `${JSON.stringify(index, null, 2)}\n`);
  return path;
}

export { collectTasks, pendingByProject };
