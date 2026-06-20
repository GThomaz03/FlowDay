import { readFileSync, writeFileSync, unlinkSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import {
  generalPendingTasks,
  parseDailyNote,
  parseTaskLine,
  pendingByProject,
} from "../src/parse.js";
import {
  appendLousaBlocksToDaily,
  rolloverToToday,
  toggleTaskInDaily,
} from "../src/write.js";
import { buildIndex } from "../src/index-builder.js";
import {
  blocksRoundTrip,
  blocksToMarkdown,
  resetBlockIdCounter,
} from "../src/lousa.js";
import { safeWriteFile } from "../src/safe-write.js";

const fixturesDir = join(import.meta.dirname, "..", "fixtures");

function loadFixture(name: string): string {
  return readFileSync(join(fixturesDir, name), "utf8");
}

describe("parseTaskLine", () => {
  it("extrai tags, marco, data e block id", () => {
    const task = parseTaskLine(
      " ",
      "Revisar doc #projeto/cliente-alpha 📅 2026-06-25 ^task-a1",
      "2026-06-20",
      1,
    );

    expect(task.title).toBe("Revisar doc");
    expect(task.projectSlugs).toEqual(["cliente-alpha"]);
    expect(task.dueDate).toBe("2026-06-25");
    expect(task.id).toBe("task-a1");
    expect(task.subNotes).toEqual([]);
  });
});

describe("sub-notes (DEC-024)", () => {
  it("parseia sub-notas indentadas sob task pai", () => {
    const note = parseDailyNote(
      "2026-06-19",
      loadFixture("2026-06-19-subnotes.md"),
    );

    expect(note.tasks).toHaveLength(2);
    expect(note.tasks[0].subNotes).toHaveLength(1);
    expect(note.tasks[0].subNotes[0].text).toBe(
      "Esse botao deve ter o nome de Abacaxi",
    );
  });
});

describe("pendingByProject", () => {
  const notes = ["2026-06-18.md", "2026-06-19.md", "2026-06-20.md"].map(
    (file) => parseDailyNote(file.replace(".md", ""), loadFixture(file)),
  );

  it("agrupa pendências por slug", () => {
    const byProject = pendingByProject(notes);
    expect(byProject.get("cliente-alpha")?.length).toBeGreaterThan(0);
  });

  it("lista tasks gerais sem tag de projeto", () => {
    expect(generalPendingTasks(notes)).toHaveLength(1);
  });
});

describe("rolloverToToday", () => {
  const notes = ["2026-06-18.md", "2026-06-19.md"].map((file) =>
    parseDailyNote(file.replace(".md", ""), loadFixture(file)),
  );

  it("insere pendências com ^id", () => {
    const result = rolloverToToday("2026-06-20", "", notes);
    expect(result.inserted.map((t) => t.id).sort()).toContain("task-a1");
  });
});

describe("toggleTaskInDaily", () => {
  it("marca checkbox como concluído", () => {
    const content = loadFixture("2026-06-20.md");
    const updated = toggleTaskInDaily(content, "task-g1", true);
    expect(updated).toMatch(/- \[x\] Liberar acesso/);
  });
});

describe("lousa C", () => {
  it("blocksToMarkdown gera task + sub-nota", () => {
    resetBlockIdCounter();
    const lines = blocksToMarkdown(
      [
        {
          type: "task",
          title: "Adicionar botao",
          id: "btn-1",
          subNotes: ["Esse botao deve ter o nome de Abacaxi"],
        },
      ],
      "cliente-alpha",
    );
    expect(lines[0]).toContain("#projeto/cliente-alpha");
    expect(lines[1]).toBe("  - Esse botao deve ter o nome de Abacaxi");
  });

  it("round-trip blocos", () => {
    resetBlockIdCounter();
    const blocks = blocksRoundTrip(
      [
        {
          type: "task",
          title: "Test task",
          id: "t-1",
          subNotes: ["Sub A"],
        },
      ],
      "cliente-alpha",
      "2026-06-20",
    );
    expect(blocks[0].title).toBe("Test task");
    expect(blocks[0].subNotes[0]).toBe("Sub A");
  });

  it("appendLousaBlocksToDaily preserva conteúdo existente", () => {
    const existing = loadFixture("2026-06-20.md");
    const updated = appendLousaBlocksToDaily(
      "2026-06-20",
      existing,
      [{ type: "task", title: "Nova task", id: "new-1", subNotes: [] }],
      "cliente-alpha",
    );
    expect(updated).toContain("Liberar acesso");
    expect(updated).toContain("Nova task");
  });
});

describe("safeWriteFile", () => {
  it("escreve arquivo com backup", async () => {
    const tmp = join(fixturesDir, "_safe-write-test.md");
    writeFileSync(tmp, "original\n", "utf8");

    await safeWriteFile(tmp, "updated\n");
    expect(readFileSync(tmp, "utf8")).toBe("updated\n");
    expect(existsSync(`${tmp}.bak`)).toBe(true);

    unlinkSync(tmp);
    unlinkSync(`${tmp}.bak`);
  });
});

describe("buildIndex", () => {
  it("gera index.json estrutura v1", () => {
    const notes = ["2026-06-18.md", "2026-06-19.md", "2026-06-20.md"].map(
      (file) => parseDailyNote(file.replace(".md", ""), loadFixture(file)),
    );
    const index = buildIndex("/vault", "Diário de atividades", notes);
    expect(index.version).toBe(1);
    expect(index.tasks.some((t) => t.id === "task-a1")).toBe(true);
  });
});
