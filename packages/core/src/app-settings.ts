import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { homedir } from "node:os";
import { existsSync } from "node:fs";

import type { AppSettings } from "@flowday/parser";

const SETTINGS_DIR =
  process.platform === "win32"
    ? join(process.env.APPDATA ?? homedir(), "FlowDay")
    : join(homedir(), ".config", "flowday");

const SETTINGS_PATH = join(SETTINGS_DIR, "settings.json");

const DEFAULT_SETTINGS: AppSettings = {
  vaultPath: null,
  onboardingComplete: false,
};

export async function loadAppSettings(): Promise<AppSettings> {
  if (!existsSync(SETTINGS_PATH)) return { ...DEFAULT_SETTINGS };
  const raw = await readFile(SETTINGS_PATH, "utf8");
  return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } as AppSettings;
}

export async function saveAppSettings(settings: AppSettings): Promise<void> {
  await mkdir(SETTINGS_DIR, { recursive: true });
  await writeFile(SETTINGS_PATH, `${JSON.stringify(settings, null, 2)}\n`, "utf8");
}

export { SETTINGS_DIR, SETTINGS_PATH };

export const defaultAppSettings = (): AppSettings => ({ ...DEFAULT_SETTINGS });
