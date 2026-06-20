# Design Brief — FlowDay

> Sessão de design · 2026-06-20  
> Skills aplicadas: ui-ux-pro-max, impeccable (product register), design-taste-frontend  
> Referências: 5 imagens enviadas por Gabriel + docs de produto

---

## 1. Design Read (inferência do brief)

**"Reading this as:** app desktop de produtividade para profissional solo com múltiplos projetos, linguagem **dark minimalista** próxima ao Obsidian/Linear, com **timeline/Gantt simplificado** como tela hero, sidebar de projetos, painel contextual à direita, e acentos de cor **por projeto** — não decorativos."

---

## 2. Análise das referências

| # | Referência | O que funciona para FlowDay | O que não copiar |
|---|------------|----------------------------|------------------|
| **A** | **Seu Obsidian** (vault real) | Tema escuro, densidade confortável, tags visíveis, calendário lateral, sensação "ferramenta de trabalho" | File tree completo (FlowDay não é clone do Obsidian); grafo pequeno no canto |
| **B** | **Team calendar** (weekly grid) | Sidebar com seções; painel direito "Esta semana"; blocos coloridos por tipo; navegação Dia/Semana/Mês | Grade **horária** (9h–17h) — FlowDay opera em **nível de dia**, não de hora |
| **C** | **Timeline / Relational studio** ⭐ | **Referência principal.** Barras horizontais por task, linha "hoje", toggle "Show done", filtros, header com busca + Create task, sidebar escura | Multi-usuário/avatars; dependências curvas entre tasks (P2 talvez) |
| **D** | **Calendário roxo** (month + lista) | Código de cor por evento; lista lateral com timeline vertical; navegação por mês | Sidebar roxa saturada; estética consumer/mobile; mês como view principal |
| **E** | **Dashboard ATHUD** (claro/roxo) | Agrupamento por categorias na sidebar | Tema claro; visual corporativo genérico; tabela de policies |

### Síntese visual

```
Referência C (timeline)  →  layout e cronograma (70%)
Referência A (Obsidian)    →  tom escuro, tags, familiaridade (20%)
Referência B (team cal)    →  painel direito contextual (10%)
```

---

## 3. Princípios de UI (Impeccable · product register)

FlowDay é **product UI** (design serve a tarefa), não marketing.

| Princípio | Aplicação no FlowDay |
|-----------|---------------------|
| Uma família tipográfica | Sans geométrica/humanista única (ex: Geist, IBM Plex Sans, Source Sans 3) |
| Escala fixa em rem | h1 ~1.25rem sidebar, body 0.875–1rem, labels 0.75rem |
| Cor restrita | Superfícies neutras tintadas; cor = projeto ou estado semântico |
| Segunda camada neutra | Sidebar ligeiramente mais escura/clara que o canvas |
| Sem motion decorativa | 150–200ms só em hover, toggle, expandir painel |
| Empty states úteis | "Nenhuma task hoje — criar uma?" com ação |
| Confiabilidade Linear-like | Botões, inputs e checkboxes consistentes em todas as telas |

### Anti-patterns a evitar (Impeccable + Taste)

- Inter + gradiente roxo + cards genéricos ("AI slop")
- Calendário mensual como tela principal (já decidido: cronograma)
- Texto cinza demais no escuro (contraste ≥ 4.5:1)
- Bordas pesadas — separar com **tom de superfície**, não linhas grossas
- Emoji como ícones de navegação

---

## 4. Arquitetura de layout (shell do app)

### 4.1 Estrutura proposta

```
┌──────────────────────────────────────────────────────────────────────┐
│  Title bar custom (borderless Tauri) — arrastar janela               │
├────────┬─────────────────────────────────────────────┬───────────────┤
│        │  Top bar: breadcrumb · busca ⌘K · + task    │               │
│  Nav   ├─────────────────────────────────────────────┤   Painel      │
│  240px │                                             │   contextual  │
│        │           ÁREA PRINCIPAL                    │   280px       │
│ · Dia  │     (Cronograma | Visão Dia | Projeto)     │   (colapsável)│
│ · Cron │                                             │               │
│ · Proj │                                             │  · detalhe    │
│ ─────  │                                             │  · mini-cal   │
│ Projetos│                                            │  · agenda     │
│ (tags) │                                             │               │
│ ─────  │                                             │               │
│ ⚙      │                                             │               │
└────────┴─────────────────────────────────────────────┴───────────────┘
```

### 4.2 Navegação principal (sidebar esquerda)

| Item | Ícone | Descrição |
|------|-------|-----------|
| **Cronograma** | ▬▬ | Timeline projetos × dias — **default ao abrir** (Grupo A ✅) |
| **Calendário** | ▦ | Mês ou semana; dots por projeto; painel do dia |
| **Hoje** | ◉ | Visão do dia — secundária |
| **Projetos** | ⊞ | Lista + detalhe; **Abrir Lousa** em qualquer projeto |
| — | — | Separador |
| **Projetos ativos** | ● cor | Lista scrollável com contador de pendências |
| **+ Novo projeto** | + | Ação fixa |
| — | — | Separador |
| **Configurações** | ⚙ | Vault path, temas, about |

### 4.3 Painel direito (contextual)

Muda conforme seleção — **dois modos principais**:

| Modo | Quando | Conteúdo |
|------|--------|----------|
| **Contexto** | Nada selecionado / task clicada | Mini-calendário, resumo semana, detalhe task/marco |
| **Lousa** | Projeto selecionado ou "Abrir Lousa" | Editor livre + preview "Tasks detectadas" + Salvar na daily |

**Lousa (DEC-023, DEC-026)** — **Opção C · Blocos** escolhida (Grupo F):

- Uma task = um bloco; **Enter** = nova task, **Tab** = sub-nota
- Checkbox **renderizado** (não mostrar `- [ ]` literal)
- Sub-notas indentadas abaixo da task pai (ex: Abacaxi)
- **Não** marcar concluída na Lousa — ver Grupo H

| Opção | UX | Status |
|-------|-----|--------|
| **A · WYSIWYG** | Editor único; checkbox inline ao digitar | Arquivo |
| **B · Split** | Escrita + preview com checkboxes reais | Arquivo |
| **C · Blocos** | Uma task = um bloco; Enter/Tab para estrutura | ✅ Final |

**Calendário mensal (Grupo G):**

- Grade do mês + seção **"Período por projeto (hoje → apresentação)"**
- Barra horizontal por `#projeto/slug` até marco ◆
- Painel do dia: countdown "X dias até apresentação"

**Marcar concluída (Grupo H):**

| Onde | Sim? |
|------|------|
| Visão Hoje | ✅ checkbox inline |
| Detalhe Projeto | ✅ checkbox por task |
| Painel contextual | ✅ ao selecionar task |
| Lousa | ❌ criar/editar apenas |

---

## 5. Telas a desenhar no Penpot (inventário)

### MVP — ordem de prioridade

| # | Tela | Descrição | Referência base | Penpot |
|---|------|-----------|-----------------|--------|
| **T1** | **Cronograma** | Barras agregadas por projeto; ◆ marcos | Ref. C | ✅ Grupo A |
| **T2** | **Visão Hoje** | Tasks por `#projeto/*` + Geral | Ref. B | ✅ Grupo B |
| **T3** | **Detalhe Projeto** | Lista + sub-itens + toggle concluídas | Ref. C | ✅ Grupo I |
| **T4** | **Lousa** | **Opção C · Blocos** (Enter/Tab) | Ref. A | ✅ Grupo F |
| **T5** | **Onboarding** | Vault + dailies + 1º projeto | — | ✅ Grupo E |
| **T6** | **Calendário mensal** | Grade + período até apresentação | Ref. D | ✅ Grupo G |
| **T7** | **Lista Projetos** | Grid + contador pendências | — | ✅ Grupo I |
| **T8** | **Configurações** | Vault path, sync, tema | — | ✅ Grupo I |
| **T9** | **Modais** | Novo projeto + Novo marco | — | ✅ Grupo I |
| **T10** | **Empty + Sync** | Sem tasks, lousa vazia, vault off, sync | — | ✅ Grupo J |
| ~~Modais task~~ | ~~Nova task~~ | **Descartado** — usar Lousa | — | ❌ |

### Jornada completa (Grupo D — Penpot)

| # | Tela | Ação do usuário |
|---|------|-----------------|
| J1 | Onboarding | Configura vault + dailies + 1º projeto |
| J2 | Cronograma | Abre app (default) |
| J3 | Cronograma | Clica projeto → "Abrir Lousa" |
| J4 | Lousa aberta | Escreve tasks + sub-itens (ex: Abacaxi) |
| J5 | Pós-salvar | Tags/`^id` injetados; cronograma atualiza |
| J6 | Detalhe Projeto | Lista agregada com sub-notas |
| J7 | Calendário mensal | Visão mês; dia selecionado no painel |
| J8 | Hoje + Lousa | Mesma Lousa de qualquer aba |

### P1 — depois do MVP

| # | Tela |
|---|------|
| T7 | Grafo do projeto |
| T8 | Busca global (⌘K) |
| T9 | Revisão do dia |
| T10 | Configurações completas |

---

## 6. T1 — Cronograma (especificação detalhada)

Inspirado na **Ref. C (Timeline)**.

### Estrutura

```
        │ 20 seg  21 ter  22 qua  23 qui  24 sex  25 sáb │
        │    │       │       │       │       │       │     │
Cliente │    ████████████████████████████████           ◆   │  ← barra task-a1
Alpha   │    ████████████                                   │  ← barra task-a2
        │    │       │       │       │       │       │     │
Interno │         ██████████████████████        ◆         │
Y       │    │       │       │       │       │       │     │
        │    │       │       │  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │  ← fim de semana tracejado
        │    │       │       │       │       │       │     │
        └────┴───────┴───────┴───────┴───────┴───────┴─────┘
                              ↑ linha "Hoje" (accent sutil)
```

### Controles (topo da área principal)

- Toggle: **Dia | Semana | Mês** (default: Semana)
- Seletor de intervalo: `‹ 16 jun – 22 jun ›`
- Botão **Hoje**
- Toggle **Mostrar concluídas** (off por default)
- **Filtro** por projeto(s)
- **+ Task** (primário, canto direito)

### Elementos visuais

| Elemento | Visual |
|----------|--------|
| Barra de task | Retângulo arredondado (radius 6px), altura ~28px, cor do projeto a 40% opacidade, texto truncado |
| Marco `#marco` | Losango ◆ ou pill fixo na data, cor do projeto sólida |
| Linha hoje | 1px vertical accent (#6366F1 ou similar), glow sutil |
| Fim de semana | Fundo levemente diferente ou hatching sutil (Ref. C) |
| Hover barra | Brightness +10%, tooltip com título + datas |

### Comportamento

- Scroll horizontal infinito (ou paginado por semana)
- Click barra → painel direito + highlight
- Drag barra → alterar data alvo (P1?)
- Múltiplas barras empilhadas na mesma linha de projeto

---

## 7. T2 — Visão Hoje

### Layout

```
┌─ Hoje · Sábado, 20 de junho ──────────── 3/8 concluídas ─┐
│                                                            │
│  #projeto/cliente-alpha                          2 tasks   │
│  ☐ Revisar documentação          📅 25 jun               │
│  ☐ Responder e-mail                                        │
│                                                            │
│  #projeto/interno-y                              1 task    │
│  ☐ Atualizar planilha                                      │
│                                                            │
│  Geral                                           2 tasks   │
│  ☐ Liberar acesso                                          │
│  ☑ Fazer relatório mensual                                 │
│                                                            │
│  [ + Nova task ]                                           │
└────────────────────────────────────────────────────────────┘
```

- Agrupamento automático por tag `#projeto/*`
- Seção **Geral** sempre por último
- Tasks roladas de dias anteriores: badge sutil "desde 18 jun"
- Quick-add: **Abrir Lousa** do projeto (não modal campo a campo)

## 8. Design tokens (proposta v0.1)

### 8.1 Superfícies (OKLCH-inspired, valores hex para Penpot)

| Token | Hex | Uso |
|-------|-----|-----|
| `bg-app` | `#0D0D0F` | Fundo janela |
| `bg-sidebar` | `#131316` | Sidebar nav |
| `bg-surface` | `#1A1A1F` | Cards, barras, inputs |
| `bg-elevated` | `#222228` | Hover, dropdowns |
| `bg-canvas` | `#0F0F12` | Área do cronograma |
| `border-subtle` | `#2A2A32` | Divisores quando necessário |

### 8.2 Texto

| Token | Hex | Uso |
|-------|-----|-----|
| `text-primary` | `#EDEDEF` | Títulos, tasks |
| `text-secondary` | `#A1A1AA` | Metadados, datas |
| `text-muted` | `#71717A` | Placeholders, fins de semana |
| `text-accent` | `#818CF8` | Links, hoje, seleção |

### 8.3 Semântica

| Token | Hex | Uso |
|-------|-----|-----|
| `accent` | `#6366F1` | Primário, linha hoje, CTA |
| `success` | `#22C55E` | Task concluída |
| `warning` | `#F59E0B` | Atrasada |
| `danger` | `#EF4444` | Erro sync |

### 8.4 Projetos (paleta assignável)

8 cores distinguíveis no escuro:

| Slug exemplo | Cor barra |
|--------------|-----------|
| cliente-alpha | `#6366F1` indigo |
| interno-y | `#14B8A6` teal |
| unnu | `#A855F7` purple |
| ideias | `#F97316` orange |
| … | `#EC4899`, `#22C55E`, `#EAB308`, `#3B82F6` |

### 8.5 Tipografia

| Role | Fonte sugerida | Size | Weight |
|------|----------------|------|--------|
| UI | **Geist** ou **IBM Plex Sans** | 14px body | 400 |
| Headings | mesma família | 18–24px | 500–600 |
| Mono (tags) | **Geist Mono** | 12px | 400 |

### 8.6 Espaçamento e radius

- Grid base: **4px**
- Padding sidebar: 16px
- Gap entre barras no cronograma: 6px
- Radius: buttons 8px, barras 6px, modais 12px
- **Sem bordas visíveis** — contraste por superfície

### 8.7 Janela (Tauri borderless)

- Title bar integrada ~40px
- Botões window: mac-style ou Windows 11 minimal
- Sem chrome nativo pesado

---

## 9. Componentes reutilizáveis (design system Penpot)

Criar como **componentes** no Penpot antes das telas:

| Componente | Variantes |
|------------|-----------|
| Button | primary · secondary · ghost · danger |
| Task row | pending · done · overdue |
| Project pill | 8 cores |
| Timeline bar | short · long · overdue |
| Milestone marker | ◆ |
| Tag chip | `#projeto/slug` |
| Sidebar item | default · active |
| Input / Search | default · focus |
| Toggle | on · off |
| Sync indicator | synced · syncing · error |
| Empty state | ilustração mínima + CTA |

---

## 10. Conexão Obsidian (sinais visuais)

O app deve **parecer irmão** do Obsidian, não concorrente:

| Sinal | Implementação |
|-------|---------------|
| Tags visíveis | Chips `#projeto/cliente-alpha` estilo Obsidian |
| Checkbox nativo | `- [ ]` / `- [x]` visual idêntico ao preview MD |
| "Abrir no Obsidian" | Link discreto no painel, ícone Obsidian |
| Sync | Indicador "vault sincronizado" — não modal invasivo |
| Vault path | Config mostra pasta real (ex: seu vault com `Projetos/`, `Diário de atividades/`) |

**Nota do vault real (Ref. A):** suas dailies parecem estar em **Diário de atividades/**, não na raiz. O onboarding deve detectar/perguntar essa pasta.

---

## 11. Funcionalidades descobertas no brief (ainda não nos requisitos)

Sugeridas durante análise das referências — avaliar inclusão:

| # | Funcionalidade | Origem | Prioridade sugerida |
|---|----------------|--------|---------------------|
| F1 | **⌘K command palette** | Ref. C | P1 |
| F2 | **Mini-calendário** no painel direito | Ref. A, B | P0 |
| F3 | **Contador pendências** na sidebar por projeto | Ref. C | P0 |
| F4 | **Badge "desde DD/MM"** em tasks roladas | Brief | P0 |
| F5 | **Hatching fim de semana** no cronograma | Ref. C | P1 |
| F6 | **Breadcrumb** no top bar | Ref. C | P1 |
| F7 | **Quick switcher** entre views (teclado) | Linear-like | P1 |
| F8 | **Indicador sync** vault | Produto | P0 |
| F9 | **Detectar pasta** `Diário de atividades` | Vault real | P0 onboarding |

---

## 12. Decisões de design pendentes (preciso da sua opinião)

### D1 · Tela default ao abrir
- **A)** Visão **Hoje** (ação imediata)
- **B)** **Cronograma** (visão estratégica)
- **Recomendação:** **A — Hoje**, com atalho rápido para Cronograma

### D2 · Densidade do cronograma
- **A)** Uma barra por task (empilhadas) — Ref. C
- **B)** Barra agregada grossa por projeto
- **Recomendação:** **A** — mais informação, alinhado à Ref. C

### D3 · Painel direito
- **A)** Sempre visível (280px)
- **B)** Colapsável / overlay
- **Recomendação:** **A** no desktop 1440px+; colapsável em janelas menores

### D4 · Estética de acento
- **A)** Indigo/roxo sutil (Linear/Vercel vibe) — alinhado Ref. C
- **B)** Manter cores do seu Obsidian (`#402E6D`, `#B5DB2E` nos tags)
- **C)** Neutro puro; cor só nos projetos
- **Recomendação:** **C** com accent indigo mínimo para "hoje" e CTAs

### D5 · Tipografia
- **A)** Geist (moderno, Vercel)
- **B)** IBM Plex Sans (ferramenta, legível)
- **C)** Source Sans 3 (neutro, Adobe)
- **Recomendação:** **Geist** — combina dark productivity apps

### D6 · Resolução alvo no Penpot
- **A)** 1440 × 900 (padrão)
- **B)** 1920 × 1080
- **Recomendação:** **1440 × 900** + variant compact 1280

---

## 13. Ordem de execução no Penpot

**Fase design (atual — antes de qualquer código):**

1. ✅ Design tokens + shell  
2. ✅ T1 Cronograma (Grupo A)  
3. ✅ T2 Visão Hoje (Grupo B)  
4. ✅ T5 Onboarding (Grupo E)  
5. ✅ Lousa C final (Grupo F)  
6. ✅ Calendário mensal v2 (Grupo G)  
7. ✅ Onde marcar concluída (Grupo H)  
8. ✅ Telas secundárias MVP (Grupo I — 7 telas)  
9. ✅ Empty states + Sync (Grupo J — 6 frames)  
10. ✅ Jornada J1–J8 (Grupo D)  
11. ✅ Mapa do app (Grupo 0)  
12. ⏳ Variante 1920×1080 (opcional)  
13. ⏳ Componentes Penpot reutilizáveis (taskBlock Lousa C)  
14. ⏳ Depois: Fase 0 código (parser + Lousa)

---

## 14. Dados de exemplo para os mocks

Usar projetos plausíveis do seu contexto:

| Projeto | Tag | Cor | Pendências mock |
|---------|-----|-----|-----------------|
| Unnu (telas) | `#projeto/unnu` | `#A855F7` | 3 tasks |
| Cliente Alpha | `#projeto/cliente-alpha` | `#6366F1` | 2 tasks + marco 25/06 |
| Ideias | `#projeto/ideias` | `#F97316` | 1 task |
| Geral | — | — | 2 tasks |

Daily de exemplo: `2026-06-20.md` com tasks do DEC-011.

---

## 15. Decisões de design (sessão 2026-06-20)

| ID | Decisão |
|----|---------|
| DD-01 | **Grupo A (Cronograma)** aprovado como tela principal; Grupo B = secundária |
| DD-02 | Barras **agregadas** por projeto (não uma barra por task) |
| DD-03 | Painel direito **colapsável** (botão › no top bar) |
| DD-04 | Cores personalizáveis; padrão **cinza + roxo** (`#7C5CFC`) |
| DD-05 | Tipografia: **Inter Tight** (disponível no Penpot) |
| DD-06 | Resoluções Penpot: **1440×900** (notebook) e **1920×1080** (24–27") |

| DD-07 | **Lousa** no painel direito substitui criação task-a-task |
| DD-08 | Sub-itens indentados = notas da task pai |
| DD-09 | **Calendário mensal** na nav (complementar ao cronograma) |

### Frames no Penpot (Page 1) — layout vertical

| Grupo | Conteúdo | y ≈ | Status |
|-------|----------|-----|--------|
| **0** | **Mapa do app** — índice visual de todos os grupos | 0 | ✅ |
| **A** | Cronograma hero (1440 + 1920) | 650 | ✅ |
| **B** | Visão Hoje (1440 + 1920) | 2010 | ✅ |
| **E** | Onboarding 3 passos | 3370 | ✅ |
| **F** | **Lousa C · Blocos** (final) | 4570 | ✅ |
| **G** | Calendário v2 · período até apresentação | 5570 | ✅ |
| **H** | Onde marcar task concluída (4 contextos) | 6670 | ✅ |
| **I** | Telas secundárias: Detalhe, Lista, Config, modais, Cron+Lousa, Painel | 7370 | ✅ |
| **J** | Empty states + Sync (6 frames) | 9600 | ✅ |
| **D** | Jornada J1–J8 horizontal com legendas | 10800 | ✅ |
| **Arquivo** | Duplicatas e rascunhos (Lousa A/B, Grupo C antigo) | x:12800, y:650 | ✅ |

### Grupo I — inventário das 7 telas

| # | Frame | Descrição |
|---|-------|-----------|
| 1 | T3 · Detalhe Projeto | Lista tasks + sub-notas + painel contextual |
| 2 | T · Lista Projetos | Grid projetos + contador pendências |
| 3 | T10 · Configurações | Vault, dailies, sync, tema |
| 4 | Novo projeto | Modal criar projeto |
| 5 | Novo marco | Modal criar `#marco` |
| 6 | T · Cronograma + Lousa C | Shell com painel Lousa aberto |
| 7 | Painel task · contextual | Painel 320px isolado (detalhe task) |

### Grupo J — inventário

| # | Frame | Descrição |
|---|-------|-----------|
| 1 | Empty · Sem tasks hoje | Visão Hoje vazia + CTA Lousa |
| 2 | Empty · Lousa vazia | Hint Enter/Tab |
| 3 | Empty · Vault desconectado | Erro onboarding/config |
| 4 | Sync · ok | Badge verde |
| 5 | Sync · sync | Badge accent animado |
| 6 | Sync · err | Banner conflito daily |

---

## 16. Histórico

| Data | Evento |
|------|--------|
| 2026-06-20 | Brief inicial com 5 referências visuais |
| 2026-06-20 | 4 frames Penpot criados (2 opções × 2 resoluções) |
| 2026-06-20 | Grupo A aprovado; Grupo C (onboarding + modais); Fase 0 parser iniciada |
| 2026-06-20 | Grupo D jornada: Lousa, sub-itens, calendário mensal; design-first |
| 2026-06-20 | **MVP design completo:** Grupos 0–J organizados; Lousa C final; jornada J1–J8 |
