import type { DailyNote, ParsedTask, SubNote, TaskStatus } from "./types.js";

const TASK_LINE = /^(\s*)-\s+\[([ xX])\]\s+(.+)$/;
const SUBNOTE_LINE = /^(\s+)-\s+(.+)$/;

const PROJECT_TAG = /#projeto\/([\w-]+)/g;
const MILESTONE_TAG = /#marco\b/;
const DUE_DATE = /📅\s*(\d{4}-\d{2}-\d{2})/;
const BLOCK_ID = /\^([\w-]+)/;

export function parseDailyFileName(fileName: string): string | null {
  const match = /^(\d{4}-\d{2}-\d{2})\.md$/i.exec(fileName);
  return match?.[1] ?? null;
}

function parseSubNotes(
  lines: string[],
  startIndex: number,
  taskIndent: number,
): { subNotes: SubNote[]; nextIndex: number } {
  const subNotes: SubNote[] = [];
  let i = startIndex;

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") {
      i++;
      continue;
    }
    if (TASK_LINE.test(line)) break;

    const subMatch = SUBNOTE_LINE.exec(line);
    if (!subMatch) break;

    const indent = subMatch[1].length;
    if (indent <= taskIndent) break;

    subNotes.push({
      text: subMatch[2].trim(),
      lineNumber: i + 1,
      rawLine: line,
    });
    i++;
  }

  return { subNotes, nextIndex: i };
}

export function parseDailyNote(date: string, content: string): DailyNote {
  const lines = content.split(/\r?\n/);
  const tasks: ParsedTask[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = TASK_LINE.exec(line);
    if (!match) continue;

    const taskIndent = match[1].length;
    const task = parseTaskLine(match[2], match[3], date, i + 1, line);
    const { subNotes, nextIndex } = parseSubNotes(lines, i + 1, taskIndent);
    task.subNotes = subNotes;
    tasks.push(task);
    i = nextIndex - 1;
  }

  return { date, content, tasks };
}

export function parseTaskLine(
  checkbox: string,
  body: string,
  sourceDate: string,
  lineNumber: number,
  rawLine?: string,
): ParsedTask {
  const status: TaskStatus = checkbox.toLowerCase() === "x" ? "done" : "pending";
  const projectSlugs = [...body.matchAll(PROJECT_TAG)].map((m) => m[1]);
  const dueMatch = DUE_DATE.exec(body);
  const idMatch = BLOCK_ID.exec(body);

  const title = body
    .replace(PROJECT_TAG, "")
    .replace(MILESTONE_TAG, "")
    .replace(DUE_DATE, "")
    .replace(BLOCK_ID, "")
    .replace(/\s{2,}/g, " ")
    .trim();

  return {
    id: idMatch?.[1] ?? null,
    rawLine: rawLine ?? `- [${checkbox}] ${body}`,
    title,
    status,
    projectSlugs,
    isMilestone: MILESTONE_TAG.test(body),
    dueDate: dueMatch?.[1] ?? null,
    sourceDate,
    lineNumber,
    subNotes: [],
  };
}

export function parseDailyNotes(
  files: Array<{ fileName: string; content: string }>,
): DailyNote[] {
  return files
    .map(({ fileName, content }) => {
      const date = parseDailyFileName(fileName);
      if (!date) return null;
      return parseDailyNote(date, content);
    })
    .filter((note): note is DailyNote => note !== null)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function collectTasks(notes: DailyNote[]): ParsedTask[] {
  return notes.flatMap((n) => n.tasks);
}

/** Latest occurrence per ^task-id across dailies */
export function latestTasksById(notes: DailyNote[]): Map<string, ParsedTask> {
  const byId = new Map<string, ParsedTask>();

  for (const note of notes) {
    for (const task of note.tasks) {
      if (!task.id) continue;
      const existing = byId.get(task.id);
      if (!existing || note.date >= existing.sourceDate) {
        byId.set(task.id, { ...task, sourceDate: note.date });
      }
    }
  }

  return byId;
}

export function pendingTasks(notes: DailyNote[]): ParsedTask[] {
  const latest = latestTasksById(notes);
  return [...latest.values()].filter((t) => t.status === "pending");
}

export function pendingByProject(
  notes: DailyNote[],
): Map<string, ParsedTask[]> {
  const grouped = new Map<string, ParsedTask[]>();

  for (const task of pendingTasks(notes)) {
    if (task.projectSlugs.length === 0) continue;
    for (const slug of task.projectSlugs) {
      const list = grouped.get(slug) ?? [];
      list.push(task);
      grouped.set(slug, list);
    }
  }

  return grouped;
}

export function generalPendingTasks(notes: DailyNote[]): ParsedTask[] {
  return pendingTasks(notes).filter((t) => t.projectSlugs.length === 0);
}

export function tasksForDate(notes: DailyNote[], date: string): ParsedTask[] {
  const note = notes.find((n) => n.date === date);
  return note?.tasks.filter((t) => t.status === "pending") ?? [];
}

export function milestones(notes: DailyNote[]): ParsedTask[] {
  return pendingTasks(notes).filter((t) => t.isMilestone);
}
