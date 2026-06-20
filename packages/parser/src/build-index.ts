import type { DailyNote, FlowDayIndex, IndexedTask, ProjectSummary } from "./types.js";
import { latestTasksById, pendingByProject } from "./parse.js";

export function buildIndex(
  vaultPath: string,
  dailiesFolder: string,
  notes: DailyNote[],
): FlowDayIndex {
  const appearances = new Map<string, Set<string>>();

  for (const note of notes) {
    for (const task of note.tasks) {
      if (!task.id) continue;
      const set = appearances.get(task.id) ?? new Set<string>();
      set.add(note.date);
      appearances.set(task.id, set);
    }
  }

  const latest = latestTasksById(notes);
  const tasks: IndexedTask[] = [...latest.entries()].map(([id, task]) => {
    const dates = [...(appearances.get(id) ?? [task.sourceDate])].sort();
    return {
      ...task,
      appearances: dates,
      lastSeenDate: dates[dates.length - 1] ?? task.sourceDate,
    };
  });

  const byProject = pendingByProject(notes);
  const projects: ProjectSummary[] = [...byProject.entries()].map(
    ([slug, list]) => ({
      slug,
      pendingCount: list.length,
      doneCount: 0,
    }),
  );

  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    vaultPath,
    dailiesFolder,
    tasks,
    projects,
  };
}
