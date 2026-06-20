import { existsSync } from "node:fs";
import { join } from "node:path";

export function detectDailiesFolder(vaultPath: string): string {
  const candidates = ["Diário de atividades", "Daily Notes", "Dailies", ""];
  for (const folder of candidates) {
    const dir = folder ? join(vaultPath, folder) : vaultPath;
    if (existsSync(dir)) return folder;
  }
  return "Diário de atividades";
}
