# Smoke Test — FlowDay v0.1.0

Checklist manual pré-release (jornada J1–J8):

- [ ] J1 Onboarding: selecionar vault, pasta dailies, criar primeiro projeto
- [ ] J2 Cronograma: barras por projeto, linha hoje, marcos ◆
- [ ] J3/J4 Lousa C: Enter nova task, Tab sub-nota (Abacaxi), Salvar na daily
- [ ] J5 Sync: badge ok; rollover ao reabrir app
- [ ] J6 Detalhe projeto: lista + sub-notas + toggle concluídas
- [ ] J7 Calendário: grade mês + painel do dia
- [ ] J8 Hoje: agrupamento por projeto + marcar concluída (não na Lousa)
- [ ] Obsidian: task aparece como `- [ ]` / `- [x]` no `.md`
- [ ] Portable: copiar ZIP para outro PC, apontar vault, funciona

Comandos:

```bash
npm test
npm run typecheck
npm run build -w @flowday/desktop
npm run tauri build -w @flowday/desktop   # requer Rust
```
