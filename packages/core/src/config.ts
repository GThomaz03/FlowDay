import type { FlowDayConfig } from "@flowday/parser";

import type { FlowDayFs } from "./fs.js";
import { joinPath } from "./path.js";

const DEFAULT_CONFIG: FlowDayConfig = {
  version: 1,
  dailiesFolder: "Diário de atividades",
  projects: [],
};

export async function loadConfig(
  vaultPath: string,
  fs: FlowDayFs,
): Promise<FlowDayConfig> {
  const path = joinPath(vaultPath, ".flowday", "config.json");
  if (!(await fs.exists(path))) return { ...DEFAULT_CONFIG };
  const raw = await fs.readFile(path);
  return { ...DEFAULT_CONFIG, ...JSON.parse(raw) } as FlowDayConfig;
}

export async function saveConfig(
  vaultPath: string,
  config: FlowDayConfig,
  fs: FlowDayFs,
): Promise<void> {
  const dir = joinPath(vaultPath, ".flowday");
  await fs.mkdir(dir);
  await fs.writeFile(
    joinPath(dir, "config.json"),
    `${JSON.stringify(config, null, 2)}\n`,
  );
}

export function getDailiesDir(vaultPath: string, config: FlowDayConfig): string {
  return joinPath(vaultPath, config.dailiesFolder);
}
