import type { LousaTaskBlock } from "@flowday/parser";

import { useAppStore } from "../../store/useAppStore";

export function LousaEditor() {
  const blocks = useAppStore((s) => s.lousaBlocks);
  const setLousaBlocks = useAppStore((s) => s.setLousaBlocks);
  const slug = useAppStore((s) => s.lousaProjectSlug);
  const saveLousa = useAppStore((s) => s.saveLousa);
  const closeLousa = useAppStore((s) => s.closeLousa);

  function updateBlock(index: number, patch: Partial<LousaTaskBlock>) {
    const next = blocks.map((b, i) => (i === index ? { ...b, ...patch } : b));
    setLousaBlocks(next);
  }

  function updateSubNote(blockIndex: number, subIndex: number, text: string) {
    const block = blocks[blockIndex];
    const subNotes = [...block.subNotes];
    subNotes[subIndex] = text;
    updateBlock(blockIndex, { subNotes });
  }

  function addSubNote(blockIndex: number) {
    const block = blocks[blockIndex];
    updateBlock(blockIndex, { subNotes: [...block.subNotes, ""] });
  }

  function addBlock() {
    setLousaBlocks([
      ...blocks,
      { type: "task", title: "", id: null, subNotes: [] },
    ]);
  }

  function onKeyDown(e: React.KeyboardEvent, blockIndex: number) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      addBlock();
    }
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      addSubNote(blockIndex);
    }
  }

  return (
    <div>
      <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 8 }}>
        Lousa · #{slug} · Enter = task · Tab = sub-nota
      </div>
      {blocks.map((block, i) => (
        <div key={i} className="lousa-block">
          <div className="task-row">
            <input type="checkbox" disabled aria-label="checkbox visual" />
            <input
              value={block.title}
              placeholder="Nova task…"
              onChange={(e) => updateBlock(i, { title: e.target.value })}
              onKeyDown={(e) => onKeyDown(e, i)}
            />
          </div>
          {block.subNotes.map((sub, si) => (
            <input
              key={si}
              className="sub-note"
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                outline: "none",
                marginLeft: 26,
                marginTop: 4,
              }}
              value={sub}
              placeholder="Sub-nota…"
              onChange={(e) => updateSubNote(i, si, e.target.value)}
            />
          ))}
        </div>
      ))}
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button className="btn btn-primary" onClick={() => saveLousa()}>
          Salvar na daily
        </button>
        <button className="btn btn-secondary" onClick={closeLousa}>
          Fechar
        </button>
      </div>
    </div>
  );
}
