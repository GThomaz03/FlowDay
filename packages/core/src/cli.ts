#!/usr/bin/env node
import { resolve } from "node:path";

import { generalPendingTasks, pendingByProject } from "@flowday/parser";

import { nodeFs } from "./fs-node.js";
import { VaultService } from "./vault-service.js";

async function main() {
  const args = process.argv.slice(2);
  let vaultPath = process.env.FLOWDAY_VAULT_PATH ?? "";
  let today = new Date().toISOString().slice(0, 10);

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--vault" && args[i + 1]) vaultPath = args[++i];
    else if (args[i] === "--today" && args[i + 1]) today = args[++i];
  }

  if (!vaultPath) {
    console.error("Usage: flowday sync --vault PATH [--today YYYY-MM-DD]");
    process.exit(1);
  }

  const service = new VaultService(resolve(vaultPath), nodeFs);
  const result = await service.sync(today);

  if (result.status === "error") {
    console.error("Sync error:", result.error);
    process.exit(1);
  }

  console.log(`Sync OK — rollover: ${result.rolloverCount}`);
  const notes = await service.loadNotes();
  const byProject = pendingByProject(notes);
  for (const [slug, tasks] of byProject) {
    console.log(`#projeto/${slug}: ${tasks.length}`);
  }
  console.log(`Geral: ${generalPendingTasks(notes).length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
