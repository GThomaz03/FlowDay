import type { LousaBlock, LousaTaskBlock, ParsedTask } from "./types.js";
import { parseDailyNote } from "./parse.js";

let blockCounter = 0;

export function generateBlockId(prefix = "task"): string {
  blockCounter++;
  const suffix = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${suffix}${blockCounter}`;
}

export function resetBlockIdCounter(): void {
  blockCounter = 0;
}

export function blocksToMarkdown(
  blocks: LousaBlock[],
  projectSlug: string,
): string[] {
  const lines: string[] = [];

  for (const block of blocks) {
    if (block.type !== "task" || !block.title.trim()) continue;

    const id = block.id ?? generateBlockId();
    const parts = [block.title.trim(), `#projeto/${projectSlug}`];
    if (block.isMilestone) parts.push("#marco");
    if (block.dueDate) parts.push(`📅 ${block.dueDate}`);
    parts.push(`^${id}`);
    lines.push(`- [ ] ${parts.join(" ")}`);

    for (const sub of block.subNotes) {
      if (!sub.trim()) continue;
      lines.push(`  - ${sub.trim()}`);
    }
  }

  return lines;
}

export function appendBlocksToContent(
  content: string,
  blocks: LousaBlock[],
  projectSlug: string,
): string {
  const newLines = blocksToMarkdown(blocks, projectSlug);
  if (newLines.length === 0) return content;

  const suffix = content.endsWith("\n") || content.length === 0 ? "" : "\n";
  const base = content.length === 0 ? "" : content;
  return `${base}${suffix}${newLines.join("\n")}\n`;
}

/** Parse tasks for a project from daily content into Lousa blocks */
export function markdownToBlocks(
  content: string,
  date: string,
  projectSlug: string,
): LousaTaskBlock[] {
  const note = parseDailyNote(date, content);
  return note.tasks
    .filter((t) => t.projectSlugs.includes(projectSlug))
    .map(taskToBlock);
}

export function taskToBlock(task: ParsedTask): LousaTaskBlock {
  return {
    type: "task",
    title: task.title,
    id: task.id,
    subNotes: task.subNotes.map((s) => s.text),
  };
}

export function blocksRoundTrip(
  blocks: LousaBlock[],
  projectSlug: string,
  date: string,
): LousaTaskBlock[] {
  const md = appendBlocksToContent("", blocks, projectSlug);
  return markdownToBlocks(md, date, projectSlug);
}
