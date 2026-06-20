import {
  copyFile,
  mkdir,
  readdir,
  readFile,
  rename,
  unlink,
  writeFile,
} from "node:fs/promises";
import { existsSync } from "node:fs";

import type { FlowDayFs } from "./fs.js";

export const nodeFs: FlowDayFs = {
  readFile: (path) => readFile(path, "utf8"),
  writeFile: async (path, content) => {
    await writeFile(path, content, "utf8");
  },
  readDir: (path) => readdir(path),
  exists: async (path) => existsSync(path),
  mkdir: async (path) => {
    await mkdir(path, { recursive: true });
  },
  copyFile: async (from, to) => {
    await copyFile(from, to);
  },
  unlink: async (path) => {
    await unlink(path);
  },
  rename: async (from, to) => {
    await rename(from, to);
  },
};
