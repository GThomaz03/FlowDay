import {
  copyFile,
  exists,
  mkdir,
  readDir,
  readTextFile,
  remove,
  rename,
  writeTextFile,
} from "@tauri-apps/plugin-fs";

import type { FlowDayFs } from "@flowday/core";

export const tauriFs: FlowDayFs = {
  readFile: (path) => readTextFile(path),
  writeFile: (path, content) => writeTextFile(path, content),
  readDir: async (path) => {
    const entries = await readDir(path);
    return entries
      .filter((e) => e.isFile)
      .map((e) => e.name ?? "")
      .filter(Boolean);
  },
  exists: (path) => exists(path),
  mkdir: (path) => mkdir(path, { recursive: true }),
  copyFile: (from, to) => copyFile(from, to),
  unlink: (path) => remove(path),
  rename: (from, to) => rename(from, to),
};
