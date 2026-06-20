# FlowDay

App desktop portable (Tauri 2 + React) para organizar tasks de múltiplos projetos com foco em cronograma, sync bidirecional com Obsidian via daily notes `YYYY-MM-DD.md`.

## Requisitos

- Node.js 22+
- Rust (para build Tauri)
- Windows 10/11

## Desenvolvimento

```bash
npm install
npm test
npm run dev          # app desktop
npm run parse        # CLI pendências (fixtures)
npm run sync -- --vault PATH --today YYYY-MM-DD
```

## Build release

```bash
npm run build -w @flowday/desktop
```

Tag `v0.1.0` dispara GitHub Actions com ZIP portable + instalador.

## Documentação

- [CONTEXTO.md](docs/CONTEXTO.md)
- [REQUISITOS.md](docs/REQUISITOS.md)
- [ROADMAP.md](docs/ROADMAP.md)
- [DESIGN-BRIEF.md](docs/DESIGN-BRIEF.md)
- [AGENTS.md](AGENTS.md)
