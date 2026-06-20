# Roadmap — FlowDay

> Definição de produto concluída em 2026-06-20.  
> Documentos: [`CONTEXTO.md`](CONTEXTO.md) · [`REQUISITOS.md`](REQUISITOS.md) · [`DECISOES.md`](DECISOES.md)

---

## Visão em uma linha

App desktop portable que lê/escreve daily notes do Obsidian, agrega tasks por `#projeto/slug`, mostra cronograma com barras de continuidade e rollover automático.

---

## Fases

### Fase 0 — Validação técnica (1–2 semanas)

**Objetivo:** Provar que o parser e a escrita funcionam com o vault real.

| Entrega | Descrição |
|---------|-----------|
| Parser Markdown | Extrair tasks, tags, `^id`, `📅`, `#marco` de `YYYY-MM-DD.md` |
| Writer | Inserir/atualizar checkbox, rollover na daily de hoje |
| Testes | Suite com fixtures baseadas na convenção v0.3 |
| Index local | `.flowday/index.json` — cache de tasks e projetos |

**Critério de saída:** Script/CLI que lista pendências por projeto a partir de uma pasta de dailies.

---

### Fase 1 — MVP (4–6 semanas)

**Objetivo:** App usable no dia a dia.

| Tela | Função |
|------|--------|
| **Cronograma** | Tela hero (default): linhas por projeto, barras agregadas, ◆ marcos |
| **Visão Dia** | Secundária: tasks de hoje por `#projeto/*` + gerais |
| **Projeto** | Lista agregada de pendências; toggle concluídas |
| **Editor** | Escrever na daily; criar task sempre com tag |
| **Config** | Caminho vault, cadastro de projetos (slug + cor) |

| Stack | Tauri 2 + React + TypeScript |
| Build | Portable Windows |

**Critério de saída:** Critérios de aceite em `REQUISITOS.md` §5.

---

### Fase 2 — Profundidade (3–4 semanas)

| Entrega | Prioridade |
|---------|------------|
| Aba Notas por projeto (dailies que mencionam o tag) | P1 |
| Grafo do projeto | P1 |
| Busca global | P1 |
| Revisão diária / semanal | P1 |
| Command palette | P1 |
| Abrir no Obsidian (URI) | P1 |

---

### Fase 3 — Integrações (quando estável)

| Entrega | Prioridade |
|---------|------------|
| Outlook M365 (Graph API) | P2 |
| Templates de nota | P2 |
| Hotkey global de captura | P2 |

---

## Convenção Markdown (referência rápida)

```markdown
# 2026-06-20

- [ ] Revisar doc #projeto/cliente-alpha 📅 2026-06-25 ^task-a1
- [ ] Reunião sprint #marco #projeto/cliente-alpha 📅 2026-06-25
- [ ] Liberar acesso ^task-g1
```

---

## Próximo passo imediato

**MVP v0.1 implementado** — código monorepo completo:

- ✅ `@flowday/parser` — sub-notas, Lousa C, safe-write, testes
- ✅ `@flowday/core` — VaultService + CLI sync
- ✅ `@flowday/desktop` — Tauri 2 + telas MVP + Lousa C
- ✅ CI (`ci.yml`) + release (`release.yml`)

**Próximo:** smoke test com vault real · instalar Rust · `npm run tauri build` · tag `v0.1.0` · GitHub Release
