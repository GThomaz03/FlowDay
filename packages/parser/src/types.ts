export type TaskStatus = "pending" | "done";

export interface SubNote {
  text: string;
  /** 1-based line number in source file */
  lineNumber: number;
  rawLine: string;
}

export interface ParsedTask {
  /** Stable block id from ^task-id */
  id: string | null;
  /** Raw markdown line (without leading list marker normalization) */
  rawLine: string;
  title: string;
  status: TaskStatus;
  /** #projeto/slug tags (without #) */
  projectSlugs: string[];
  isMilestone: boolean;
  /** Target date from 📅 emoji */
  dueDate: string | null;
  /** Source daily note filename stem, e.g. 2026-06-20 */
  sourceDate: string;
  lineNumber: number;
  /** Indented lines without checkbox under this task (DEC-024) */
  subNotes: SubNote[];
}

export interface DailyNote {
  date: string;
  content: string;
  tasks: ParsedTask[];
}

export interface FlowDayIndex {
  version: 1;
  updatedAt: string;
  vaultPath: string;
  dailiesFolder: string;
  tasks: IndexedTask[];
  projects: ProjectSummary[];
}

export interface IndexedTask extends ParsedTask {
  /** All daily dates where this task id appears */
  appearances: string[];
  lastSeenDate: string;
}

export interface ProjectSummary {
  slug: string;
  pendingCount: number;
  doneCount: number;
}

export interface RolloverResult {
  content: string;
  inserted: ParsedTask[];
  skipped: ParsedTask[];
}

export interface LousaTaskBlock {
  type: "task";
  title: string;
  id: string | null;
  subNotes: string[];
  isMilestone?: boolean;
  dueDate?: string | null;
}

export type LousaBlock = LousaTaskBlock;

export interface FlowDayConfig {
  version: 1;
  dailiesFolder: string;
  projects: ProjectDefinition[];
}

export interface ProjectDefinition {
  slug: string;
  name: string;
  color: string;
}

export interface AppSettings {
  vaultPath: string | null;
  onboardingComplete: boolean;
}
