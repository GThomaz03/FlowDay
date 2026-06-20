#!/usr/bin/env node
import { readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";

import {
  generalPendingTasks,
  parseDailyFileName,
  parseDailyNote,
  pendingByProject,
} from "./parse.js";

async function main() {
  const dailiesDir = resolve(process.argv[2] ?? "fixtures");

  const entries = await readdir(dailiesDir, { withFileTypes: true });
  const notes = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const date = parseDailyFileName(entry.name);
    if (!date) continue;
    const content = await readFile(join(dailiesDir, entry.name), "utf8");
    notes.push(parseDailyNote(date, content));
  }

  notes.sort((a, b) => a.date.localeCompare(b.date));

  const byProject = pendingByProject(notes);
  const general = generalPendingTasks(notes);

  console.log(`\nFlowDay — pendências (${dailiesDir})\n`);

  if (byProject.size === 0 && general.length === 0) {
    console.log("Nenhuma pendência encontrada.\n");
    return;
  }

  for (const [slug, tasks] of [...byProject.entries()].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    console.log(`#projeto/${slug} (${tasks.length})`);
    for (const task of tasks) {
      const due = task.dueDate ? ` 📅 ${task.dueDate}` : "";
      const id = task.id ? ` ^${task.id}` : "";
      console.log(`  - ${task.title}${due}${id}`);
    }
    console.log();
  }

  if (general.length > 0) {
    console.log(`Geral (${general.length})`);
    for (const task of general) {
      const id = task.id ? ` ^${task.id}` : "";
      console.log(`  - ${task.title}${id}`);
    }
    console.log();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
