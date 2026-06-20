import { useState } from "react";

import { projectColors } from "@flowday/ui-tokens";

import { useAppStore } from "../../store/useAppStore";

export function Modals() {
  const modal = useAppStore((s) => s.modal);
  const setModal = useAppStore((s) => s.setModal);
  const addProject = useAppStore((s) => s.addProject);
  const addMarco = useAppStore((s) => s.addMarco);
  const config = useAppStore((s) => s.config);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [color, setColor] = useState<string>(projectColors[0]);
  const [marcoTitle, setMarcoTitle] = useState("");
  const [marcoDate, setMarcoDate] = useState(new Date().toISOString().slice(0, 10));
  const [marcoSlug, setMarcoSlug] = useState(config?.projects[0]?.slug ?? "");

  if (!modal) return null;

  return (
    <div className="modal-backdrop" onClick={() => setModal(null)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {modal === "novo-projeto" && (
          <>
            <h2 style={{ margin: 0 }}>Novo projeto</h2>
            <div className="field">
              <label>Nome</label>
              <input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="field">
              <label>Slug</label>
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="cliente-alpha"
              />
            </div>
            <div className="field">
              <label>Cor</label>
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
            </div>
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button className="btn btn-secondary" onClick={() => setModal(null)}>
                Cancelar
              </button>
              <button
                className="btn btn-primary"
                onClick={() => addProject(name, slug || name.toLowerCase().replace(/\s+/g, "-"), color)}
              >
                Criar
              </button>
            </div>
          </>
        )}
        {modal === "novo-marco" && (
          <>
            <h2 style={{ margin: 0 }}>Novo marco</h2>
            <div className="field">
              <label>Projeto</label>
              <select
                value={marcoSlug}
                onChange={(e) => setMarcoSlug(e.target.value)}
                style={{ width: "100%", padding: 10, background: "var(--bg-elevated)", borderRadius: 8, border: "1px solid var(--border-subtle)" }}
              >
                {config?.projects.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Título</label>
              <input value={marcoTitle} onChange={(e) => setMarcoTitle(e.target.value)} />
            </div>
            <div className="field">
              <label>Data</label>
              <input type="date" value={marcoDate} onChange={(e) => setMarcoDate(e.target.value)} />
            </div>
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button className="btn btn-secondary" onClick={() => setModal(null)}>
                Cancelar
              </button>
              <button
                className="btn btn-primary"
                onClick={() => addMarco(marcoSlug, marcoTitle, marcoDate)}
              >
                Criar marco
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
