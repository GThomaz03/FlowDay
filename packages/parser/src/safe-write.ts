import { copyFile, rename, unlink, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

export interface SafeWriteResult {
  path: string;
  backupPath: string | null;
}

/**
 * Atomic write: backup existing → write .tmp → rename.
 * RNF-02.2
 */
export async function safeWriteFile(
  filePath: string,
  content: string,
): Promise<SafeWriteResult> {
  const tmpPath = `${filePath}.tmp`;
  const backupPath = `${filePath}.bak`;

  let createdBackup: string | null = null;

  if (existsSync(filePath)) {
    await copyFile(filePath, backupPath);
    createdBackup = backupPath;
  }

  try {
    await writeFile(tmpPath, content, "utf8");
    if (existsSync(filePath)) {
      await unlink(filePath);
    }
    await rename(tmpPath, filePath);
  } catch (err) {
    if (existsSync(tmpPath)) {
      await unlink(tmpPath).catch(() => undefined);
    }
    throw err;
  }

  return { path: filePath, backupPath: createdBackup };
}
