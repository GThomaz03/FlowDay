import { safeWriteFile } from "./safe-write.js";

export async function writeDailyFile(
  filePath: string,
  content: string,
): Promise<void> {
  await safeWriteFile(filePath, content);
}
