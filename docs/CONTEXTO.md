# Contexto do Projeto

> **Nome de trabalho:** FlowDay (provisório)  
> **Última atualização:** 2026-06-20  
> **Status:** MVP v0.1 implementado — parser, core, app Tauri; release via tag GitHub

---

## 1. Problema

Gabriel trabalha em **múltiplos projetos simultaneamente** e usa o **Obsidian** como repositório central para:

- tarefas do dia a dia
- resumos de reuniões
- anotações por projeto
- notas diárias

Com o volume crescente de informação, o Obsidian deixou de dar conta da **organização temporal** e do **acompanhamento visual** do trabalho:

| Sintoma | Impacto |
|---------|---------|
| Notas espalhadas em vários dias | Difícil saber o que ainda está em aberto |
| Notas diárias isoladas | Contexto de projeto se perde entre dias |
| Sem visão de cronograma | Não dá para ver, de relance, o que precisa ser feito até a próxima reunião |
| Reuniões no Outlook separadas das notas | Falta de conexão entre compromissos e tarefas |
| Múltiplos projetos ativos | Sobrecarga cognitiva; sensação de bagunça |
| Texto livre convertido em task depois | Tarefas "escondidas" em prosa; fácil esquecer |
| Só notas diárias, projetos como títulos | Precisa voltar dia a dia para saber o que ficou pendente |
| Tarefas gerais misturadas com projetos | Relatórios, liberações etc. sem lugar claro |

**Em uma frase:** o Obsidian é ótimo para *escrever e guardar*, mas fraco para *acompanhar o tempo e o estado* de tarefas distribuídas em muitos projetos.

### Fluxo real de Gabriel (confirmado)

- Usa **somente notas diárias** — arquivo `YYYY-MM-DD.md` (ex: `2026-05-08.md`)
- A partir de agora adota **tags `#projeto/slug`** em toda task de projeto (em transição desde headings)
- Também anota **tarefas gerais** sem tag de projeto
- Tasks pendentes devem **aparecer automaticamente** na daily de hoje
- Prefere ver acumulado de pendências por projeto no cronograma; concluídas ocultas por padrão
- Reuniões marcadas **manualmente** (Outlook opcional no futuro)

---

## 2. Visão do Produto

Um **aplicativo desktop** com foco em **calendário e cronograma**, que:

1. **Não substitui** o Obsidian — ele continua sendo o repositório de notas
2. **Organiza visualmente** tarefas e marcos por projeto ao longo do tempo
3. **Sincroniza bidirecionalmente** com os arquivos Markdown do vault
4. **Integra reuniões** do Outlook no mesmo calendário
5. Oferece **escrita rápida** de notas e tarefas com vínculo a projetos
6. **Agrega** tarefas espalhadas em várias dailies numa visão por projeto
7. Oferece **grafo de notas** por projeto (P1)
8. Distribuição **portable** para múltiplos computadores

### Metáfora central

> O app é uma **camada de tempo e agregação** sobre o vault do Obsidian — como um Gantt pessoal simplificado, onde cada linha é um projeto e cada barra é trabalho em andamento até o próximo marco. As daily notes continuam sendo onde você escreve; o app é onde você *enxerga* tudo junto.

### Três visões principais

| Visão | O que mostra |
|-------|--------------|
| **Cronograma** | Projetos × dias, barras de continuidade, marcos/reuniões |
| **Dia** | Todas as tasks de hoje, separadas: por projeto + gerais |
| **Projeto** | Tasks acumuladas de todas as dailies + notas linkadas + grafo |

---

## 3. Usuário-alvo

| Atributo | Descrição |
|----------|-----------|
| Perfil | Profissional com múltiplos projetos paralelos |
| Ferramenta atual | Obsidian (vault local, notas diárias, tags, wikilinks) |
| Calendário externo | Microsoft Outlook |
| Nível técnico | Confortável com Markdown, tags e estrutura de pastas |
| Prioridade | Manter o fluxo no Obsidian; o app deve se adaptar a ele |

---

## 4. Princípios de Design do Produto

Estes princípios guiam todas as decisões futuras:

1. **Obsidian é a fonte da verdade** — o app lê e escreve nos mesmos arquivos `.md`
2. **Visualização > duplicação** — evitar criar dados que não existem no vault
3. **Continuidade visual** — tarefas pendentes "atravessam" dias até conclusão ou marco
4. **Baixo atrito** — captura rápida de tarefas e notas sem sair do fluxo
5. **Tema escuro nativo** — conforto visual para uso prolongado
6. **Offline-first** — funciona sem internet (exceto sync do Outlook)
7. **Não quebrar o vault** — escrita segura em Markdown; compatível com plugins comuns

---

## 5. Conceitos-chave do Domínio

### 5.1 Projeto
Frente de trabalho com identidade própria (ex: "Cliente X — Redesign", "Projeto Interno Y").  
No Obsidian: nota-índice + tag ou pasta dedicada.

### 5.2 Tarefa
Item de ação com estado (`pendente` / `em progresso` / `concluída` / `cancelada`), vinculada a um projeto, com datas de criação e alvo.

### 5.3 Marco (Milestone)
Evento fixo no tempo: reunião, entrega, deadline. Pode vir do Outlook ou ser definido manualmente.

### 5.4 Barra de continuidade
Representação visual no cronograma: estende-se da data de criação (ou último trabalho) até o próximo marco, **enquanto a tarefa estiver pendente**.

```
Projeto Alpha  |----[tarefa A pendente]----------|◆ Reunião 25/06
Projeto Beta   |--[tarefa B]--|  ✓ concluída     |◆ Entrega 28/06
```

### 5.5 Nota diária
Nota do Obsidian para um dia específico (`2026-06-20.md`). Pode conter texto livre, tarefas novas e referências a trabalho feito.

### 5.6 Sessão de trabalho (conceito proposto)
Registro opcional no diário de que uma tarefa foi trabalhada naquele dia, sem duplicar a definição da tarefa.

---

## 6. Integrações

| Sistema | Papel | Direção |
|---------|-------|---------|
| **Obsidian (vault local)** | Repositório de notas, tarefas, projetos | Bidirecional |
| **Outlook (M365)** | Reuniões automáticas | **P2** — marcos manuais no MVP |
| **Obsidian URI** | Abrir nota no Obsidian a partir do app | App → Obsidian |

### Sobre o Obsidian
- Leitura/escrita direta no sistema de arquivos (sem depender de plugin no MVP)
- Respeitar convenções do vault: pastas de daily notes, templates, tags
- Avaliar compatibilidade com **Tasks plugin** e **Dataview** (decisão pendente)

### Sobre o Outlook
- Microsoft Graph API ou integração nativa do SO
- Reuniões aparecem como marcos no calendário
- Ideal: clicar na reunião → abrir/criar nota de reunião no Obsidian

---

## 7. Experiência Visual (direção)

| Elemento | Especificação |
|----------|---------------|
| Background | Preto suave (`#121212` – `#1E1E1E`) |
| Texto | Cinza claro / branco (`#E0E0E0`, `#FFFFFF`) |
| Grades | Cinza escuro sutil (`#2A2A2A` – `#333333`) |
| Acentos | Cor por projeto (paleta pastel/neon suave) |
| Layout | Sidebar (projetos) + Cronograma central + Painel de detalhes |

**Referência de layout:** cronograma horizontal (dias) × vertical (projetos), não calendário mensal tradicional.

---

## 8. O que o app NÃO é (escopo negativo inicial)

- Não é um substituto completo do Obsidian (sem grafo, sem todos os plugins)
- Não é um gerenciador de projetos corporativo (sem Kanban complexo, sem times no MVP)
- Não é um app mobile (desktop primeiro)
- Não é um SaaS com backend próprio (dados locais)

---

## 9. Riscos e Mitigações

| Risco | Mitigação |
|-------|-----------|
| Conflito de edição (app vs Obsidian ao mesmo tempo) | File watcher com debounce; detecção de conflito; última escrita vence com aviso |
| Formato de tarefas incompatível com hábito atual | Definir convenção mínima; migrador/parser flexível |
| Vault muito grande → lentidão | Indexação incremental; cache local |
| Outlook exige autenticação complexa | MVP: importação ICS ou Graph API com conta Microsoft |
| Usuário edita manualmente e quebra parsing | Parser tolerante; validação com feedback no app |

---

## 10. Stack e Distribuição

| Item | Decisão |
|------|---------|
| Framework desktop | Tauri 2 |
| UI | React + TypeScript |
| Estilo | Dark, borderless/modern (detalhes de design depois) |
| Distribuição | Build portable Windows + instalador opcional |
| Dados | Vault Obsidian local + índice cache `.flowday/` |

---

## 11. Perguntas em Aberto

_Nenhuma pergunta bloqueante._ Detalhe de UI (barras individuais vs agregadas) será resolvido na Fase 0.

---

## 12. Histórico

| Data | Evento |
|------|--------|
| 2026-06-20 | Criação do documento de contexto a partir do PRD Manus.ai + refinamento com Gabriel |
| 2026-06-20 | Respostas de Gabriel: daily-only, tasks sempre checkbox, M365, Tauri portable, grafo por projeto |
| 2026-06-20 | Definição fechada: `YYYY-MM-DD.md`, tags `#projeto/*`, rollover automático, Outlook P2 |
