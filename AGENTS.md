# FlowDay — Agent Orchestration

Living spec for multi-agent development. Update slice status as work progresses.

## Package map

| Package | Role | Public API |
|---------|------|------------|
| `@flowday/parser` | Markdown parse/write | `parseDailyNote`, `blocksToMarkdown`, `safeWriteFile` |
| `@flowday/core` | Vault domain | `VaultService`, `loadConfig`, `saveConfig` |
| `@flowday/ui-tokens` | Design tokens | CSS variables + TS constants |
| `@flowday/desktop` | Tauri + React UI | Screens, hooks, invoke bridge |

## Quality gate (every PR)

- [ ] `npm run lint` passes
- [ ] `npm run typecheck` passes
- [ ] `npm test` passes
- [ ] bugbot review — no blockers
- [ ] Slice acceptance criteria met

## Subagents

| When | Subagent | Skill |
|------|----------|-------|
| Explore unknown code | `explore` | — |
| Implement slice | `generalPurpose` | — |
| Run tests/build | `shell` | — |
| Code review | `bugbot` | review-bugbot |
| Security (paths, FS) | `security-review` | review-security |
| CI stuck on PR | babysit | babysit |
| Large diff | split-to-prs | split-to-prs |

## Slice registry

| ID | Branch | Status | Criteria |
|----|--------|--------|----------|
| SLICE-000 | main | done | Foundation: git, CI, rules |
| SLICE-001 | feat/parser-complete | in progress | Sub-notes, lousa, safe-write, core |
| SLICE-002 | feat/tauri-shell | pending | Tauri app + shell layout |
| SLICE-003 | feat/mvp-screens | pending | All MVP screens + release |

## Decomposition rules

1. Tasks 15–45 min; split if larger.
2. Parallel agents touch different files/branches.
3. Define interfaces before UI + backend impl.
4. Merge sequentially; CI green after each merge.
