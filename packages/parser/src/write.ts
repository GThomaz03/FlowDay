import type { DailyNote, LousaBlock, ParsedTask, RolloverResult } from "./types.js";
import { latestTasksById } from "./parse.js";
import { appendBlocksToContent } from "./lousa.js";
function taskLineExists(content: string, taskId: string): boolean {
  return new RegExp(`\\^${taskId}\\b`).test(content);
}

export function formatTaskLine(task: ParsedTask): string {
  const checkbox = task.status === "done" ? "x" : " ";
  const parts: string[] = [task.title];

  if (task.isMilestone) parts.push("#marco");
  for (const slug of task.projectSlugs) {
    parts.push(`#projeto/${slug}`);
  }
  if (task.dueDate) parts.push(`📅 ${task.dueDate}`);
  if (task.id) parts.push(`^${task.id}`);

  const lines = [`- [${checkbox}] ${parts.join(" ")}`.trim()];
  for (const sub of task.subNotes) {
    lines.push(`  - ${sub.text}`);
  }
  return lines.join("\n");
}

export function ensureDailyHeader(date: string, content: string): string {
  const trimmed = content.trim();
  if (!trimmed) {
    return `# ${date}\n\n`;
  }
  if (!trimmed.startsWith("#")) {
    return `# ${date}\n\n${trimmed}\n`;
  }
  return trimmed.endsWith("\n") ? trimmed : `${trimmed}\n`;
}

export function rolloverToToday(
  todayDate: string,
  todayContent: string,
  notes: DailyNote[],
): RolloverResult {
  const content = ensureDailyHeader(todayDate, todayContent);
  const latest = latestTasksById(notes);
  const inserted: ParsedTask[] = [];
  const skipped: ParsedTask[] = [];

  const linesToAppend: string[] = [];

  for (const task of latest.values()) {
    if (task.status !== "pending" || !task.id) continue;

    if (taskLineExists(content, task.id)) {
      skipped.push(task);
      continue;
    }

    const rolled: ParsedTask = {
      ...task,
      sourceDate: todayDate,
      rawLine: formatTaskLine(task),
    };
    inserted.push(rolled);
    linesToAppend.push(rolled.rawLine);
  }

  if (linesToAppend.length === 0) {
    return { content, inserted, skipped };
  }

  const suffix = content.endsWith("\n") ? "" : "\n";
  const newContent = `${content}${suffix}${linesToAppend.join("\n")}\n`;

  return { content: newContent, inserted, skipped };
}

export function toggleTaskInDaily(
  content: string,
  taskId: string,
  done: boolean,
): string {
  const pattern = new RegExp(
    `^(\\s*-\\s+\\[)[ xX](\\]\\s+.+\\^${taskId}\\b.*)$`,
    "m",
  );

  if (!pattern.test(content)) {
    throw new Error(`Task ^${taskId} not found in daily note`);
  }

  const mark = done ? "x" : " ";
  return content.replace(pattern, `$1${mark}$2`);
}

export function appendLousaBlocksToDaily(
  date: string,
  content: string,
  blocks: LousaBlock[],
  projectSlug: string,
): string {
  const withHeader = ensureDailyHeader(date, content);
  return appendBlocksToContent(withHeader, blocks, projectSlug);
}