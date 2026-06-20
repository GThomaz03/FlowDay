# Requisitos — Funcionais e Não Funcionais

> **Projeto:** FlowDay  
> **Última atualização:** 2026-06-20  
> **Status:** v0.3 — definição fechada

Legenda de prioridade:
- **P0** — MVP (sem isso o app não resolve o problema)
- **P1** — Importante logo após o MVP
- **P2** — Desejável / futuro

---

## 1. Requisitos Funcionais

### RF-01 · Visualização em cronograma (P0)

| ID | Requisito |
|----|-----------|
| RF-01.1 | Exibir eixo horizontal com dias (semana/mês com scroll horizontal) |
| RF-01.2 | Exibir eixo vertical com projetos ativos (uma linha por projeto) |
| RF-01.3 | Barras **agregadas por projeto** (espessura/intensidade ∝ pendências) |
| RF-01.4 | Barra do projeto reflete **acumulado** de pendências; concluídas somem |
| RF-01.5 | Exibir marcos (reuniões, deadlines) como ícones/marcadores fixos na data |
| RF-01.6 | Destacar o dia atual |
| RF-01.7 | Permitir zoom/navegação: semana, mês, intervalo customizado |
| RF-01.8 | **Visão Calendário mensal:** grade do mês + indicadores por projeto no dia; painel lateral com pendências do dia selecionado |

### RF-02 · Gestão de projetos (P0)

| ID | Requisito |
|----|-----------|
| RF-02.1 | Criar projeto com nome, cor e tag/pasta associada |
| RF-02.2 | Listar projetos ativos na sidebar |
| RF-02.3 | Arquivar/concluir projeto (ocultar do cronograma sem apagar notas) |
| RF-02.5 | Clicar projeto em qualquer tela abre **Lousa** no painel direito |
| RF-02.5 | Filtrar cronograma por um ou mais projetos |
| RF-02.6 | **Visão projeto:** tasks pendentes agregadas; concluídas **ocultas** com toggle |
| RF-02.7 | **Visão projeto:** listar todas as notas/dias que mencionam o projeto |
| RF-02.8 | **Grafo do projeto:** nós = notas/dias, arestas = temporal + wikilinks — P1 |
| RF-02.9 | Indicador visual de "saúde" do projeto — P1 |

### RF-03 · Gestão de tarefas (P0)

| ID | Requisito |
|----|-----------|
| RF-03.1 | Criar tarefa vinculada a um projeto **ou** à seção Geral |
| RF-03.2 | Definir data de criação (automática) e data alvo (reunião/deadline) opcional |
| RF-03.3 | Estados: `pendente`, `em progresso`, `concluída`, `cancelada` |
| RF-03.4 | Marcar tarefa como concluída (atualiza Obsidian) |
| RF-03.5 | Editar título da tarefa |
| RF-03.6 | **Toda entrada acionável é `- [ ]`** — app não cria texto solto como pseudo-tarefa |
| RF-03.7 | Block ID (`^task-id`) gerado pelo app para rastrear mesma task entre dias |
| RF-03.8 | Tarefas **gerais** (sem projeto): seção "Geral" ou sem tag `#projeto/*` |
| RF-03.9 | Prioridade — P1 |
| RF-03.10 | **Rollover automático:** pendências aparecem na daily de hoje ao abrir o app |
| RF-03.11 | Criar **marco manual** (reunião/deadline) com `#marco` + `#projeto/slug` + `📅` |

### RF-04 · Integração Obsidian — leitura (P0)

| ID | Requisito |
|----|-----------|
| RF-04.1 | Configurar caminho do vault do Obsidian |
| RF-04.2 | Ler **notas diárias** e extrair tasks por seção (heading) e tag |
| RF-04.3 | Identificar projeto **somente** por tag `#projeto/<slug>` (headings legado: leitura only) |
| RF-04.4 | Interpretar YAML frontmatter quando presente |
| RF-04.5 | Interpretar tags e wikilinks |
| RF-04.6 | Monitorar alterações no vault (file watcher) e atualizar UI |
| RF-04.7 | Agregar tasks do mesmo projeto de múltiplas dailies |
| RF-04.8 | Indexar vault para busca — P1 |

### RF-05 · Integração Obsidian — escrita (P0)

| ID | Requisito |
|----|-----------|
| RF-05.1 | Ao criar task no app, inserir na daily do dia na seção correta |
| RF-05.2 | Ao concluir/editar no app, atualizar linha `- [ ]` / `- [x]` no `.md` |
| RF-05.3 | Preservar resto da nota (texto livre, outras seções) intacto |
| RF-05.4 | Escrita atômica / segura |
| RF-05.5 | Abrir nota no Obsidian via URI |
| RF-05.6 | Sempre inserir `#projeto/<slug>` ao criar task de projeto |
| RF-05.7 | Rollover: copiar/sincronizar linha pendente na daily de hoje (mesmo `^task-id`) |

### RF-06 · Captura via Lousa (P0)

| ID | Requisito |
|----|-----------|
| RF-06.1 | **Lousa** no painel direito ao selecionar projeto (sidebar, cronograma, detalhe, calendário, Hoje) |
| RF-06.2 | Editor WYSIWYG: `- [ ]` vira **checkbox visual** ao digitar (estilo Obsidian) |
| RF-06.3 | Ao **Salvar**, persistir Markdown na daily; injetar `#projeto/<slug>` e `^task-id` |
| RF-06.4 | Sub-linhas indentadas sem checkbox = notas da task pai |
| RF-06.5 | **Lousa não é** o fluxo principal para marcar task concluída |
| RF-06.6 | Gravar bloco na daily de hoje (`YYYY-MM-DD.md`) com sync bidirecional |
| RF-06.7 | Templates de nota — P1 |
| RF-06.8 | Atalhos de teclado para abrir Lousa — P1 |

### RF-07 · Notas diárias (P0)

| ID | Requisito |
|----|-----------|
| RF-07.1 | Abrir/criar nota diária do dia selecionado |
| RF-07.2 | Arquivo daily: **`YYYY-MM-DD.md`**; pasta configurável |
| RF-07.3 | **Visão Dia:** todas as tasks de hoje agrupadas por projeto + Geral |
| RF-07.4 | **Rollover automático** de pendências para daily de hoje — P0 |
| RF-07.5 | Revisão do dia — P1 |
| RF-07.6 | Marcar concluída: **Hoje**, **Detalhe Projeto**, **painel contextual** — não na Lousa |

### RF-08 · Integração Outlook (P2)

| ID | Requisito |
|----|-----------|
| RF-08.1 | Autenticar conta Microsoft 365 corporativa |
| RF-08.2 | Importar eventos/reuniões do calendário Outlook |
| RF-08.3 | Exibir reuniões como marcos no cronograma |
| RF-08.4 | Associar reunião a um projeto |
| RF-08.5 | Clicar em reunião → criar/abrir nota no Obsidian |

### RF-08M · Marcos manuais (P0)

| ID | Requisito |
|----|-----------|
| RF-08M.1 | Criar marco/reunião manualmente no app |
| RF-08M.2 | Persistir no Markdown com `#marco #projeto/slug 📅` |
| RF-08M.3 | Exibir ◆ no cronograma na data do marco |

### RF-09 · Busca e navegação (P1)

| ID | Requisito |
|----|-----------|
| RF-09.1 | Busca global por tarefas, projetos e conteúdo de notas |
| RF-09.2 | Filtros: por projeto, status, data, tag |
| RF-09.3 | Paleta de comandos (estilo Obsidian `Ctrl+P`) — P1 |
| RF-09.4 | Histórico de notas recentes — P2 |

### RF-10 · Captura rápida / Inbox (P1)

| ID | Requisito |
|----|-----------|
| RF-10.1 | Caixa de entrada para ideias/tarefas sem projeto definido |
| RF-10.2 | Processar inbox: atribuir projeto e data alvo |
| RF-10.3 | Atalho global do sistema (hotkey) para captura — P2 |

### RF-11 · Revisões periódicas (P1)

| ID | Requisito |
|----|-----------|
| RF-11.1 | Revisão diária: tarefas abertas, rollovers sugeridos |
| RF-11.2 | Revisão semanal: panorama por projeto |
| RF-11.3 | Sugerir arquivar tarefas stale (sem atividade há X dias) — P2 |

### RF-12 · Configurações (P0)

| ID | Requisito |
|----|-----------|
| RF-12.1 | Configurar caminho do vault |
| RF-12.2 | Configurar pasta de daily notes e template |
| RF-12.3 | Configurar convenção de tags de projeto |
| RF-12.4 | Configurar cores por projeto |
| RF-12.5 | Configurar conta Outlook — P2 |
| RF-12.6 | Exportar/importar configurações |
| RF-12.7 | Caminho do índice cache local (`.flowday/`) |

### RF-13 · Visão do dia (P0)

| ID | Requisito |
|----|-----------|
| RF-13.1 | Tela/lista com todas as tasks do dia selecionado |
| RF-13.2 | Agrupamento: uma seção por projeto + seção **Geral** |
| RF-13.3 | Checkbox inline para marcar concluída |
| RF-13.4 | Contador: X de Y concluídas hoje |
| RF-13.5 | Destaque para tasks gerais (relatório, liberar acesso, etc.) |

### RF-14 · Agregação e grafo por projeto (P1)

| ID | Requisito |
|----|-----------|
| RF-14.1 | Aba **Tasks:** pendentes por padrão; toggle **Mostrar concluídas** |
| RF-14.2 | Aba **Notas** com lista de dailies que contêm o projeto |
| RF-14.3 | Aba **Grafo** com visualização de nós e conexões |
| RF-14.4 | Grafo: nó por daily; aresta temporal entre dias consecutivos com atividade |
| RF-14.5 | Grafo: arestas por wikilinks entre notas do mesmo projeto |

---

## 2. Requisitos Não Funcionais

### RNF-01 · Performance (P0)

| ID | Requisito |
|----|-----------|
| RNF-01.1 | Inicialização do app em < 3s com vault de até 5.000 notas |
| RNF-01.2 | Atualização da UI após mudança no vault em < 500ms (debounced) |
| RNF-01.3 | Scroll do cronograma fluido (60fps) com até 20 projetos ativos |

### RNF-02 · Confiabilidade (P0)

| ID | Requisito |
|----|-----------|
| RNF-02.1 | Nunca corromper arquivos do vault |
| RNF-02.2 | Backup antes de escrita em arquivo existente (`.bak` ou histórico) |
| RNF-02.3 | Detecção e aviso de conflito de edição simultânea |
| RNF-02.4 | Funcionar offline (exceto sync Outlook) |

### RNF-03 · Usabilidade (P0)

| ID | Requisito |
|----|-----------|
| RNF-03.1 | Tema escuro como padrão e único no MVP |
| RNF-03.2 | Interface em português |
| RNF-03.3 | Feedback visual claro para ações (salvar, sync, erro) |
| RNF-03.4 | Onboarding na primeira execução (apontar vault, criar primeiro projeto) |

### RNF-04 · Compatibilidade (P0)

| ID | Requisito |
|----|-----------|
| RNF-04.1 | Windows 10/11 (prioridade — ambiente do usuário) |
| RNF-04.2 | Arquivos Markdown UTF-8 padrão Obsidian |
| RNF-04.3 | Build **portable** (executável sem instalador) |
| RNF-04.4 | Stack: Tauri 2 + React + TypeScript |

### RNF-08 · Distribuição (P0)

| ID | Requisito |
|----|-----------|
| RNF-08.1 | Release portable para Windows (zip ou exe standalone) |
| RNF-08.2 | Configuração portável: apontar vault em cada máquina |
| RNF-08.3 | Tamanho do bundle < 30MB (meta Tauri) |

### RNF-05 · Segurança e privacidade (P0)

| ID | Requisito |
|----|-----------|
| RNF-05.1 | Dados permanecem locais; nenhum envio a servidores próprios |
| RNF-05.2 | Tokens do Outlook armazenados de forma segura (OS keychain) |
| RNF-05.3 | Acesso ao vault apenas com permissão explícita do usuário |

### RNF-06 · Manutenibilidade (P1)

| ID | Requisito |
|----|-----------|
| RNF-06.1 | Parser de Markdown modular e testável |
| RNF-06.2 | Logs de sync para diagnóstico |
| RNF-06.3 | Testes automatizados para parser e escrita |

### RNF-07 · Extensibilidade (P2)

| ID | Requisito |
|----|-----------|
| RNF-07.1 | Arquitetura que permita plugins futuros |
| RNF-07.2 | API interna para scripts de migração de vault |

---

## 3. Convenção de Dados (v0.3 — final)

> **Status:** Aprovada. Ver `DECISOES.md`.

### 3.1 Estrutura do vault

```
vault/
├── 2026-05-08.md
├── 2026-06-20.md
└── .flowday/          # cache do app (gitignore recomendado)
    └── index.json
```

Pasta das dailies configurável no onboarding.

### 3.2 Formato da nota diária

```markdown
# 2026-06-20

- [ ] Revisar documentação #projeto/cliente-alpha 📅 2026-06-25 ^task-a1
- [ ] Adicionar o botão na lateral #projeto/cliente-alpha ^task-ui1
    - Esse botão deve ter o nome de Abacaxi
- [ ] Responder e-mail #projeto/cliente-alpha ^task-a2
- [ ] Reunião de alinhamento #marco #projeto/cliente-alpha 📅 2026-06-25
- [ ] Liberar acesso ao sistema ^task-g1
- [ ] Fazer relatório mensal ^task-g2
```

**Regras:**
| Elemento | Uso |
|----------|-----|
| `#projeto/<slug>` | **Obrigatório** em task de projeto |
| `#marco` | Reunião/deadline manual |
| `📅 YYYY-MM-DD` | Data alvo do marco ou deadline da task |
| `^task-id` | ID estável; rollover entre dailies |
| Indentação (sub-linha) | Nota/contexto da task **pai** (sem checkbox); não vira task separada |
| Sem `#projeto/*` | Task **geral** do dia |

### 3.3 Rollover automático

1. Ao iniciar o dia (ou abrir o app), pendências com `^task-id` são **inseridas** em `YYYY-MM-DD.md` de hoje.
2. Checkbox `- [ ]` permanece até marcar `- [x]` em qualquer daily.
3. Cronograma mostra barras enquanto pendente; some ao concluir.
4. Visão projeto: concluídas ocultas; toggle para exibir histórico.

### 3.4 Tags de projeto (cadastro)

Projetos registrados no app definem slug + cor:

| Campo | Exemplo |
|-------|---------|
| Nome | Cliente Alpha |
| Slug | `cliente-alpha` |
| Tag | `#projeto/cliente-alpha` |
| Cor | `#4A9EFF` |

---

## 4. Matriz MVP vs Futuro

| Área | MVP (P0) | Pós-MVP (P1/P2) |
|------|----------|-----------------|
| Visualização | Cronograma + **Visão Dia** | Grafo, saúde do projeto |
| Tarefas | CRUD, tags, rollover automático, marcos manuais | Prioridade, subtarefas |
| Obsidian | Sync daily `YYYY-MM-DD.md`, agregação | Grafo, templates |
| Outlook | Marcos manuais | M365 automático (P2) |
| Escrita | Editor + seções por projeto | Command palette |
| Distribuição | Portable Windows | Instalador, macOS |

---

## 5. Critérios de Aceite do MVP

O MVP estará pronto quando Gabriel conseguir:

1. Apontar o vault e ver projetos/tasks no cronograma e na visão do dia
2. Criar task no app → aparece como `- [ ]` na daily do Obsidian
3. Tasks de **Geral** aparecem separadas das tasks de projeto
4. Clicar em projeto → ver **todas** as tasks acumuladas de várias dailies
5. Pendências de ontem **aparecem sozinhas** na daily de hoje
6. Marcos de reunião manuais visíveis no cronograma
7. Build portable funcional

---

## 6. Histórico de Revisões

| Versão | Data | Alteração |
|--------|------|-----------|
| 0.1 | 2026-06-20 | Rascunho inicial |
| 0.2 | 2026-06-20 | Daily-only, visão dia, grafo, portable, M365, FlowDay |
| 0.3 | 2026-06-20 | Tags obrigatórias, rollover auto, marcos manuais, Outlook P2, daily `YYYY-MM-DD.md` |
