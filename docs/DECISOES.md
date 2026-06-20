# Registro de Decisões

> Decisões tomadas durante a fase de definição do produto.  
> Formato: **DEC-NNN** · status · data · contexto → decisão

---

## Decisões tomadas

### DEC-001 · Obsidian como fonte da verdade
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Contexto:** Gabriel é apegado ao Obsidian e não quer migrar dados.
- **Decisão:** O app lê/escreve nos arquivos `.md` do vault. Não haverá banco de dados separado para conteúdo de notas.

### DEC-002 · Foco em cronograma, não calendário mensal
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Contexto:** O problema principal é acompanhamento temporal por projeto, não agendamento de horas.
- **Decisão:** A tela principal é um cronograma (projetos × dias) com barras de continuidade, não um calendário mensal estilo Google Calendar.

### DEC-003 · Tema escuro obrigatório no MVP
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Contexto:** Preferência estética e conforto visual.
- **Decisão:** Dark mode é o único tema no MVP. Paleta: fundo ~#121212, texto claro, grades sutis.

### DEC-004 · Integração Obsidian via sistema de arquivos
- **Status:** ✅ Aprovada (MVP)
- **Data:** 2026-06-20
- **Contexto:** Evitar dependência de plugins no Obsidian.
- **Decisão:** MVP usa file watcher + leitura/escrita direta. Plugin Obsidian é P2 (opcional).

### DEC-005 · Integração Outlook
- **Status:** ✅ Aprovada (revisada)
- **Data:** 2026-06-20 · revisão 2026-06-20
- **Contexto:** Integração desejada, mas **não essencial** — Gabriel pode marcar reuniões manualmente.
- **Decisão:** Outlook/M365 fica em **P2** (testar OAuth corporativo depois). No MVP e P1, **marcos manuais** no app (`📅` + `#marco` + `#projeto/slug`) substituem a integração automática.

### DEC-006 · Desktop Windows primeiro
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Contexto:** Ambiente do usuário é Windows 10/11.
- **Decisão:** Priorizar Windows. macOS/Linux são P2.

### DEC-007 · Convenção de sintaxe de tarefas
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Contexto:** Gabriel usa `- [ ]` com tags e, às vezes, frontmatter. Costuma escrever texto livre e converter depois em task — quer eliminar esse hábito.
- **Decisão:** Toda entrada acionável é **sempre** uma task (`- [ ]`). O app nunca cria texto solto como substituto de tarefa. Formato base:
  ```markdown
  - [ ] Descrição da tarefa #projeto/nome 📅 2026-06-25 ^task-id
  ```
  Tags identificam projeto; data alvo opcional; block ID (`^task-id`) gerado pelo app para rastrear a mesma tarefa entre dias. Frontmatter opcional em daily notes para metadados do dia.

### DEC-008 · Modelo de dados: daily notes + agregação por projeto
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Contexto:** Vault usa **apenas notas diárias**. Projetos aparecem como títulos/seções dentro delas. Tarefas nascem a qualquer momento.
- **Decisão:**
  - Tarefas **nascem na nota diária** (seção de projeto ou seção geral).
  - O app **agrega** todas as tasks de um projeto em uma visão consolidada ao clicar no projeto.
  - O app pode **gerar** uma nota-índice de projeto no Obsidian (`Projects/<nome>.md`) como espelho — opcional, não obrigatório para o fluxo.
  - Índice local do app (`.flowday/index.json`) cacheia metadados para performance; conteúdo continua no `.md`.

### DEC-009 · Stack tecnológica
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Contexto:** Interface bonita, app portable para usar em vários PCs.
- **Decisão:** **Tauri 2 + React + TypeScript**. UI com design system moderno (sem chrome nativo pesado). Build portable para Windows (`.exe` ou pasta portable).

### DEC-010 · Nome do aplicativo
- **Status:** ✅ Aprovada (provisório)
- **Data:** 2026-06-20
- **Decisão:** Nome de trabalho **FlowDay** (simples, pode mudar depois). Pasta do projeto permanece `gestao-projetos`.

### DEC-011 · Estrutura do vault e daily notes
- **Status:** ✅ Aprovada (revisada)
- **Data:** 2026-06-20
- **Decisão:**
  - Apenas **notas diárias** no vault.
  - Nome do arquivo: **`YYYY-MM-DD.md`** (ex: `2026-05-08.md`).
  - Pasta configurável no onboarding (raiz ou subpasta).
  - A partir de agora, **tags são o padrão** — headings `##` deixam de ser a fonte de verdade (legado ainda parseado se existir).

### DEC-012 · Conta Outlook
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:** Conta **Microsoft 365 corporativa** (trabalho). Integração via Microsoft Graph API. Autenticação OAuth2 com token no keychain do SO.

### DEC-013 · Duas categorias de tarefa
- **Status:** ✅ Aprovada (revisada)
- **Data:** 2026-06-20
- **Decisão:**
  1. **Por projeto** — tag `#projeto/<slug>`; aparecem no cronograma do projeto.
  2. **Gerais** — sem tag `#projeto/*`; visíveis na visão do dia; não entram no cronograma de projetos.

### DEC-014 · Grafo de notas por projeto
- **Status:** ✅ Aprovada (P1)
- **Data:** 2026-06-20
- **Decisão:** Ao abrir um projeto, oferecer aba **Grafo** mostrando notas diárias conectadas ao projeto (nós = dias/notas, arestas = continuidade temporal e wikilinks). Inspiração: graph view do Obsidian, filtrado por projeto.

### DEC-015 · Distribuição portable
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:** Releases incluem build **portable** (sem instalador). Configuração (caminho do vault, tokens) fica em pasta local ao executável ou `%APPDATA%`.

### DEC-016 · Formato das daily notes
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:** Arquivo nomeado **`YYYY-MM-DD.md`** (ex: `2026-05-08.md`). Título interno opcional; data inferida pelo nome do arquivo.

### DEC-017 · Identificação de projeto
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:** **Tag `#projeto/<slug>` é obrigatória** em toda task de projeto. O app sempre insere a tag ao criar tasks. Headings antigos são ignorados como fonte de verdade (compatibilidade de leitura apenas).

### DEC-018 · Rollover e continuidade de tasks
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:**
  - Tasks pendentes **aparecem automaticamente** na daily de hoje (mesmo `^task-id`).
  - No **cronograma**, a barra de cada projeto reflete o **acumulado de todas as tasks pendentes** daquele projeto (não uma barra por task individual no MVP — ver nota abaixo).
  - Na **visão do projeto**, tasks concluídas ficam **ocultas por padrão**, com toggle "Mostrar concluídas".

> **Nota de design:** Cronograma usa **barra agregada por projeto** (DEC-021). A regra de negócio é: pendências sempre visíveis até conclusão.

### DEC-019 · Marcos e reuniões
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:** Reuniões marcadas **manualmente** no app ou no Markdown:
  ```markdown
  - [ ] Reunião de alinhamento #marco #projeto/cliente-alpha 📅 2026-06-25
  ```
  Integração Outlook fica para P2.

### DEC-020 · Outlook M365 corporativo
- **Status:** ⏸ Adiada (P2)
- **Data:** 2026-06-20
- **Decisão:** Testar OAuth corporativo quando o núcleo estiver estável. Não bloqueia MVP nem P1.

---

### DEC-021 · Detalhe visual das barras no cronograma
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:** **Barra agregada por projeto** no cronograma (Grupo A no Penpot). Uma linha por `#projeto/slug`; espessura/intensidade reflete volume de pendências. Marcos `#marco` como ◆ na data. Detalhe por task fica na visão Projeto e no painel direito.

### DEC-022 · Tela principal e navegação default
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:**
  - **Cronograma** é a tela hero e **default ao abrir** o app (Grupo A aprovado).
  - **Visão Hoje** permanece na nav como tela secundária (Grupo B não transmite sensação de tempo/dias).
  - Painel direito **colapsável** (como no mockup Grupo A).

### DEC-023 · Captura de tasks via Lousa (substitui modal task-a-task)
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:**
  - **Não** usar modal "Nova task" campo a campo no MVP.
  - Ao clicar em um **projeto** (sidebar, cronograma, detalhe projeto, calendário), abrir **Lousa** no painel direito.
  - Lousa = editor de texto livre estilo Obsidian; usuário escreve notas e tasks no fluxo natural.
  - Ao **Salvar**, o app extrai `- [ ]` / `- [x]`, injeta `#projeto/<slug>` e `^task-id`, e grava na daily de hoje.

### DEC-024 · Sub-itens e notas aninhadas
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:** Tasks podem ter **filhos indentados** (Markdown aninhado). Sub-linhas sem checkbox ficam **notas da task pai**:
  ```markdown
  - [ ] Adicionar o botão na lateral #projeto/cliente-alpha ^task-ui1
      - Esse botão deve ter o nome de Abacaxi
  ```
  - Parser trata indentação como metadado/contexto da task pai (não vira task separada).
  - Na UI: sub-itens aparecem indentados abaixo da task (visão Projeto, Hoje, painel).

### DEC-025 · Calendário mensal na navegação
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:**
  - Item **Calendário** na sidebar (alterna Semana / **Mês**).
  - Mês = grade + **faixas de período** por projeto (hoje → apresentação/marco).
  - Complementa o cronograma (semana); **não** substitui como tela default.

### DEC-026 · Lousa WYSIWYG (3 opções de UX)
- **Status:** ✅ Aprovada — **Opção C (Blocos)**
- **Data:** 2026-06-20
- **Decisão:**
  - **Opção C (Blocos)** escolhida por Gabriel.
  - Cada task = bloco com checkbox + título; **Enter** = nova task; **Tab** = sub-nota indentada.
  - Checkbox visual (não exibir `- [ ]` literal); persistência Markdown ao salvar.
  - Opções A e B arquivadas no Penpot (referência apenas).

### DEC-027 · Onde marcar task como concluída
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:**
  - **Lousa = criar/editar texto** — não é o lugar principal para concluir tasks.
  - **Marcar concluída** em: Visão Hoje, Detalhe Projeto, painel contextual (task selecionada).
  - Ação grava `- [x]` na daily e atualiza cronograma/calendário.
  - Protótipo no **Grupo H** do Penpot.

### DEC-028 · Arquivo de duplicatas no Penpot
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:** Sempre mover rascunhos/duplicatas para **`Arquivo - duplicatas e rascunhos`** (x:12800). Canvas principal mantém apenas telas completas (Grupos A–H).

### DEC-029 · Design Penpot MVP aprovado para implementação
- **Status:** ✅ Aprovada
- **Data:** 2026-06-20
- **Decisão:** Telas Penpot (Grupos 0–J, Lousa C, jornada J1–J8) aprovadas por Gabriel. Início da implementação código conforme ROADMAP.

### DEC-030 · Release MVP v0.1.0 (implementação)
- **Status:** ✅ Aprovada (implementação concluída)
- **Data:** 2026-06-20
- **Decisão:** Monorepo `@flowday/parser`, `@flowday/core`, `@flowday/ui-tokens`, `@flowday/desktop` (Tauri 2). CI GitHub Actions + release ZIP/exe on tag.

---

## Decisões pendentes

_Nenhuma decisão bloqueante._

---

## Histórico

| Data | Ação |
|------|------|
| 2026-06-20 | Criação do registro com 6 decisões aprovadas e 6 pendentes |
| 2026-06-20 | Respostas de Gabriel: +9 decisões aprovadas, modelo daily-only, FlowDay, Tauri |
| 2026-06-20 | Definição fechada: tags obrigatórias, rollover automático, Outlook P2, daily `YYYY-MM-DD.md` |
| 2026-06-20 | UI: Grupo A (Cronograma) aprovado; barras agregadas; Hoje como secundária |
| 2026-06-20 | Lousa lateral, sub-itens aninhados, calendário mensal; modais task-a-task descartados |
| 2026-06-20 | Grupos E–H: onboarding, lousa 3 opções, calendário v2, marcar concluída; arquivo duplicatas |
| 2026-06-20 | DEC-029: design MVP aprovado; início implementação até release portable |
