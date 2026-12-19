// Catálogo das 60 skills do pstack (plugin local em ~/.minimax/plugins/pstack).
// Textos em português e classificação "funciona no MiniMax Code" revisados skill a skill.
export const SKILLS = {
  "principle-foundational-thinking": {
    "id": "principle-foundational-thinking",
    "pt": "Define os tipos e estruturas centrais antes da lógica e decide o que vai primeiro.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode",
      "figure-it-out"
    ],
    "gatilho": [
      "apply foundational thinking",
      "/principle-foundational-thinking",
      "define os tipos antes"
    ]
  },
  "principle-model-the-domain": {
    "id": "principle-model-the-domain",
    "pt": "Põe o domínio numa estrutura de dados em vez de espalhar condicionais pelos arquivos.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply model the domain",
      "/principle-model-the-domain",
      "guarda o estado numa estrutura"
    ]
  },
  "principle-type-system-discipline": {
    "id": "principle-type-system-discipline",
    "pt": "Faz o compilador rejeitar estados impossíveis e tipos misturados.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [
      "typescript-best-practices"
    ],
    "chamado_por": [
      "poteto-mode",
      "typescript-best-practices"
    ],
    "gatilho": [
      "apply type system discipline",
      "/principle-type-system-discipline",
      "torne o estado inválido irrepresentável"
    ]
  },
  "principle-attack-the-premise": {
    "id": "principle-attack-the-premise",
    "pt": "Testa a premissa que falhas repetidas assumem, antes de escrever outra correção.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply attack the premise",
      "/principle-attack-the-premise",
      "testa a premissa antes de corrigir"
    ]
  },
  "principle-redesign-from-first-principles": {
    "id": "principle-redesign-from-first-principles",
    "pt": "Redesenha como se o requisito novo tivesse sido fundamental desde o começo.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode",
      "arena",
      "no-comments"
    ],
    "gatilho": [
      "apply redesign from first principles",
      "/principle-redesign-from-first-principles",
      "redesenha em vez de encaixar"
    ]
  },
  "principle-exhaust-the-design-space": {
    "id": "principle-exhaust-the-design-space",
    "pt": "Compara 2 ou 3 protótipos lado a lado antes de escolher um desenho.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply exhaust the design space",
      "/principle-exhaust-the-design-space",
      "compara protótipos antes"
    ]
  },
  "principle-experience-first": {
    "id": "principle-experience-first",
    "pt": "Prefere a experiência do usuário à conveniência do código e pede menos recursos.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply experience first",
      "/principle-experience-first",
      "prioriza a experiência do usuário"
    ]
  },
  "principle-never-block-on-the-human": {
    "id": "principle-never-block-on-the-human",
    "pt": "Segue com o trabalho reversível e mostra o resultado, em vez de perguntar se deve fazer.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode",
      "figure-it-out"
    ],
    "gatilho": [
      "apply never block on the human",
      "/principle-never-block-on-the-human",
      "faz e mostra, não pergunta"
    ]
  },
  "principle-laziness-protocol": {
    "id": "principle-laziness-protocol",
    "pt": "Prefere deletar e a menor mudança possível a criar abstrações novas.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode",
      "figure-it-out"
    ],
    "gatilho": [
      "apply laziness protocol",
      "/principle-laziness-protocol",
      "a menor mudança que resolve"
    ]
  },
  "principle-subtract-before-you-add": {
    "id": "principle-subtract-before-you-add",
    "pt": "Remove código morto e validações redundantes antes de construir o novo.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply subtract before you add",
      "/principle-subtract-before-you-add",
      "apaga antes de somar"
    ]
  },
  "principle-minimize-reader-load": {
    "id": "principle-minimize-reader-load",
    "pt": "Corta camadas e estado escondido para quem lê o código responder rápido.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply minimize reader load",
      "/principle-minimize-reader-load",
      "reduz a carga de leitura"
    ]
  },
  "principle-fix-root-causes": {
    "id": "principle-fix-root-causes",
    "pt": "Rastreia o sintoma até o primeiro erro do sistema e conserta lá.",
    "grupo": "principio",
    "cluster": "principios",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode",
      "no-comments"
    ],
    "gatilho": [
      "apply fix root causes",
      "/principle-fix-root-causes",
      "conserta a causa, não o sintoma"
    ]
  },
  "principle-prove-it-works": {
    "id": "principle-prove-it-works",
    "pt": "Confere o resultado no artefato real, não em proxy nem em 'compila'.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode",
      "arena",
      "figure-it-out"
    ],
    "gatilho": [
      "apply prove it works",
      "/principle-prove-it-works",
      "mostre a saída real"
    ]
  },
  "principle-sequence-verifiable-units": {
    "id": "principle-sequence-verifiable-units",
    "pt": "Quebra o trabalho em unidades verificáveis e só avança com a anterior verde.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode",
      "figure-it-out"
    ],
    "gatilho": [
      "apply sequence verifiable units",
      "/principle-sequence-verifiable-units",
      "um commit verde por vez"
    ]
  },
  "principle-build-the-lever": {
    "id": "principle-build-the-lever",
    "pt": "Manda construir a ferramenta que faz o trabalho, em vez de fazer tudo à mão.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply build the lever",
      "/principle-build-the-lever",
      "escreve o script em vez de fazer na mão"
    ]
  },
  "principle-encode-lessons-in-structure": {
    "id": "principle-encode-lessons-in-structure",
    "pt": "Transforma a lição recorrente em lint, flag ou check, não em mais texto.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode",
      "figure-it-out",
      "no-prose",
      "show-me-your-work"
    ],
    "gatilho": [
      "apply encode lessons in structure",
      "/principle-encode-lessons-in-structure",
      "transforma a regra em lint"
    ]
  },
  "principle-guard-the-context-window": {
    "id": "principle-guard-the-context-window",
    "pt": "Manda trabalho pesado para subagentes e mantém só o resumo na conversa principal.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply guard the context window",
      "/principle-guard-the-context-window",
      "resume o que for grande"
    ]
  },
  "principle-make-operations-idempotent": {
    "id": "principle-make-operations-idempotent",
    "pt": "Faz cada operação convergir ao mesmo estado, mesmo depois de queda e retry.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply make operations idempotent",
      "/principle-make-operations-idempotent",
      "roda duas vezes, mesmo resultado"
    ]
  },
  "principle-separate-before-serializing-shared-state": {
    "id": "principle-separate-before-serializing-shared-state",
    "pt": "Elimina o compartilhamento antes de serializar o acesso a arquivos e chaves.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode",
      "arena",
      "figure-it-out"
    ],
    "gatilho": [
      "apply separate before serializing shared state",
      "/principle-separate-before-serializing-shared-state",
      "separa antes de serializar"
    ]
  },
  "principle-migrate-callers-then-delete-legacy-apis": {
    "id": "principle-migrate-callers-then-delete-legacy-apis",
    "pt": "Migra os chamadores e apaga a API antiga na mesma onda, sem camada de compatibilidade.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply migrate callers then delete legacy apis",
      "/principle-migrate-callers-then-delete-legacy-apis",
      "migra e apaga junto"
    ]
  },
  "principle-outcome-oriented-execution": {
    "id": "principle-outcome-oriented-execution",
    "pt": "Converge para a arquitetura alvo em vez de preservar estados intermediários com gambiarra.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply outcome oriented execution",
      "/principle-outcome-oriented-execution",
      "vai ao estado final"
    ]
  },
  "principle-boundary-discipline": {
    "id": "principle-boundary-discipline",
    "pt": "Valida só nas bordas do sistema e mantém a lógica de negócio em funções puras.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode",
      "typescript-best-practices"
    ],
    "gatilho": [
      "apply boundary discipline",
      "/principle-boundary-discipline",
      "valida na borda, não no miolo"
    ]
  },
  "principle-explain-the-number": {
    "id": "principle-explain-the-number",
    "pt": "Antes de medir ou reportar, descobre o que limita o número e descarta o que ele mede.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [
      "benchmark-checklist"
    ],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply explain the number",
      "/principle-explain-the-number",
      "por que esse número é esse?"
    ]
  },
  "principle-test-behavior-not-implementation": {
    "id": "principle-test-behavior-not-implementation",
    "pt": "Testa o que o usuário do código consegue observar, e não os detalhes internos.",
    "grupo": "principio",
    "cluster": "execucao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-mode"
    ],
    "gatilho": [
      "apply test behavior not implementation",
      "/principle-test-behavior-not-implementation",
      "testa comportamento observável"
    ]
  },
  "poteto-mode": {
    "id": "poteto-mode",
    "pt": "Estilo de trabalho do poteto: respostas curtas, subagentes, texto limpo e trabalho verificado.",
    "grupo": "modo",
    "cluster": "modo",
    "funciona": "parcial",
    "motivo": "Depende da Task do Cursor, do subagente poteto-agent, de slugs nomeados e do cursor-team-kit.",
    "cursor_only": [
      "Task tool com subagent_type poteto-agent",
      "modelos nomeados (opus 5.5, fable 5.2, gemini 4 neon)",
      "~/.cursor/rules/pstack-models.mdc",
      "/deslop do cursor-team-kit",
      "control-ui e control-cli do cursor-team-kit",
      "Custom Mode (Option+Enter)"
    ],
    "chama": [
      "architect",
      "swarm",
      "arena",
      "interrogate",
      "unslop",
      "technical-writing",
      "no-comments",
      "benchmark-checklist",
      "show-me-your-work",
      "figure-it-out",
      "principle-attack-the-premise",
      "principle-boundary-discipline",
      "principle-build-the-lever",
      "principle-encode-lessons-in-structure",
      "principle-exhaust-the-design-space",
      "principle-experience-first",
      "principle-explain-the-number",
      "principle-fix-root-causes",
      "principle-foundational-thinking",
      "principle-guard-the-context-window",
      "principle-laziness-protocol",
      "principle-make-operations-idempotent",
      "principle-migrate-callers-then-delete-legacy-apis",
      "principle-minimize-reader-load",
      "principle-model-the-domain",
      "principle-never-block-on-the-human",
      "principle-outcome-oriented-execution",
      "principle-prove-it-works",
      "principle-redesign-from-first-principles",
      "principle-separate-before-serializing-shared-state",
      "principle-sequence-verifiable-units",
      "principle-subtract-before-you-add",
      "principle-test-behavior-not-implementation",
      "principle-type-system-discipline"
    ],
    "chamado_por": [
      "automate-me",
      "arena",
      "figure-it-out",
      "no-comments",
      "no-prose",
      "poteto-help",
      "recall",
      "show-me-your-work",
      "swarm"
    ],
    "gatilho": [
      "/poteto-mode",
      "poteto-mode this task",
      "trabalhe no estilo poteto"
    ]
  },
  "poteto-help": {
    "id": "poteto-help",
    "pt": "Guia o usuário pelo pstack: setup, escolha de skill, playbook e princípio.",
    "grupo": "meta",
    "cluster": "modo",
    "funciona": "parcial",
    "motivo": "Indica /add-plugin, Custom Mode, /loop e ~/.cursor/rules, todos do Cursor.",
    "cursor_only": [
      "/add-plugin pstack",
      "Custom Mode do Cursor",
      "/loop do Cursor",
      "~/.cursor/rules/pstack-models.mdc",
      "/create-skill"
    ],
    "chama": [
      "poteto-mode",
      "setup-pstack",
      "create-verification-skill",
      "create-formal-verification-skill",
      "maintain-verification-skill",
      "maintain-formal-verification-skill",
      "automate-me",
      "reflect",
      "figure-it-out",
      "in-your-own-words",
      "sharpen",
      "reframe",
      "how",
      "why",
      "teach",
      "recall",
      "ketchup",
      "ketchup-video",
      "blast-radius",
      "architect",
      "arena",
      "swarm",
      "interrogate",
      "tdd",
      "typescript-best-practices",
      "no-comments",
      "unslop",
      "technical-writing",
      "bro",
      "statechart",
      "benchmark-checklist",
      "show-me-your-work",
      "correct",
      "no-prose",
      "make-bot-ui"
    ],
    "chamado_por": [],
    "gatilho": [
      "/poteto-help",
      "qual skill eu uso para revisar?",
      "como configuro o pstack?"
    ]
  },
  "setup-pstack": {
    "id": "setup-pstack",
    "pt": "Define qual modelo cada papel do pstack usa e com que orçamento de raciocínio.",
    "grupo": "automacao",
    "cluster": "modo",
    "funciona": "parcial",
    "motivo": "Escreve ~/.cursor/rules/pstack-models.mdc e valida slugs de modelo que o MCode não tem.",
    "cursor_only": [
      "~/.cursor/rules/pstack-models.mdc",
      "detecção de slugs de modelo do Cursor",
      "AskQuestion"
    ],
    "chama": [
      "arena",
      "create-verification-skill",
      "create-formal-verification-skill"
    ],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "/setup-pstack",
      "configure pstack models",
      "pstack budget"
    ]
  },
  "automate-me": {
    "id": "automate-me",
    "pt": "Transforma seu jeito de trabalhar numa skill pessoal em modo, minerando conversas antigas.",
    "grupo": "modo",
    "cluster": "modo",
    "funciona": "parcial",
    "motivo": "Usa AskQuestion e create-skill do Cursor e grava em .cursor/skills, caminho que o MCode não lê.",
    "cursor_only": [
      "AskQuestion",
      "create-skill do Cursor",
      ".cursor/skills/",
      "~/.cursor/skills/"
    ],
    "chama": [
      "unslop",
      "poteto-mode"
    ],
    "chamado_por": [
      "poteto-help",
      "recall"
    ],
    "gatilho": [
      "automate me",
      "crie meu skill de modo",
      "capture meu jeito de trabalhar"
    ]
  },
  "reflect": {
    "id": "reflect",
    "pt": "Mina a conversa por aprendizados duráveis e aponta edições concretas em skills existentes.",
    "grupo": "automacao",
    "cluster": "modo",
    "funciona": "parcial",
    "motivo": "Edita skills em .cursor/skills e ~/.cursor/skills, que o MCode não usa como destino.",
    "cursor_only": [
      ".cursor/skills/",
      "~/.cursor/skills/",
      "plugins/cache/"
    ],
    "chama": [],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "/reflect",
      "captura o que aprendemos",
      "transforma a sessão em skill"
    ]
  },
  "correct": {
    "id": "correct",
    "pt": "Acha os erros que os agentes repetem no repo e torna cada um impossível de novo.",
    "grupo": "meta",
    "cluster": "modo",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "/correct",
      "vocês erram sempre isso",
      "fixa esse erro recorrente"
    ]
  },
  "sharpen": {
    "id": "sharpen",
    "pt": "Aprofunda a tarefa em vez de aumentá-la e reescreve o prompt.",
    "grupo": "explicacao",
    "cluster": "modo",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "/sharpen",
      "aprofunda esse pedido",
      "reescreve o prompt melhor"
    ]
  },
  "create-verification-skill": {
    "id": "create-verification-skill",
    "pt": "Gera uma skill que dirige o app como o usuário, para provar comportamento de verdade.",
    "grupo": "verificacao",
    "cluster": "verificacao",
    "funciona": "parcial",
    "motivo": "Grava a skill gerada em .cursor/skills/verify-<app>/, caminho que o MCode não registra.",
    "cursor_only": [
      ".cursor/skills/verify-<app>/"
    ],
    "chama": [
      "maintain-verification-skill"
    ],
    "chamado_por": [
      "setup-pstack",
      "poteto-help",
      "maintain-verification-skill"
    ],
    "gatilho": [
      "/create-verification-skill",
      "make a control skill for this repo",
      "como provamos que o app funciona?"
    ]
  },
  "maintain-verification-skill": {
    "id": "maintain-verification-skill",
    "pt": "Audita a skill de verificação e o mapa de features, corrigindo o que está obsoleto.",
    "grupo": "verificacao",
    "cluster": "verificacao",
    "funciona": "parcial",
    "motivo": "Procura a skill em .cursor/skills/verify-*/, que o MCode não cria nem lê.",
    "cursor_only": [
      ".cursor/skills/verify-*/"
    ],
    "chama": [
      "create-verification-skill"
    ],
    "chamado_por": [
      "create-verification-skill",
      "poteto-help"
    ],
    "gatilho": [
      "/maintain-verification-skill",
      "audit the verify skill"
    ]
  },
  "create-formal-verification-skill": {
    "id": "create-formal-verification-skill",
    "pt": "Gera uma skill que prova formalmente a propriedade mais crítica do repo.",
    "grupo": "verificacao",
    "cluster": "verificacao",
    "funciona": "parcial",
    "motivo": "Precisa de toolchain externa (TLC com Java via mise, ou Lean 4) para rodar a verificação.",
    "cursor_only": [],
    "chama": [
      "statechart",
      "maintain-formal-verification-skill"
    ],
    "chamado_por": [
      "setup-pstack",
      "poteto-help",
      "maintain-formal-verification-skill"
    ],
    "gatilho": [
      "/create-formal-verification-skill",
      "model-check this race",
      "prove this invariant"
    ]
  },
  "maintain-formal-verification-skill": {
    "id": "maintain-formal-verification-skill",
    "pt": "Realinha a verificação formal com o código atual e separa drift de bug.",
    "grupo": "verificacao",
    "cluster": "verificacao",
    "funciona": "parcial",
    "motivo": "Roda verificadores externos (TLC, Lean 4) que precisam de Java, mise e toolchain Lean.",
    "cursor_only": [],
    "chama": [
      "create-formal-verification-skill"
    ],
    "chamado_por": [
      "create-formal-verification-skill",
      "poteto-help"
    ],
    "gatilho": [
      "/maintain-formal-verification-skill",
      "is the model still true to the code"
    ]
  },
  "statechart": {
    "id": "statechart",
    "pt": "Checa um modelo TLA+ ou prova em Lean 4 e desenha o resultado em Mermaid.",
    "grupo": "design",
    "cluster": "verificacao",
    "funciona": "parcial",
    "motivo": "Precisa de Node 22+, mise, Java para o TLC, Lean 4 v4.34.1 e npm pele; nada disso vem pronto.",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "create-formal-verification-skill",
      "poteto-help"
    ],
    "gatilho": [
      "/statechart",
      "desenha o modelo TLA+",
      "mostra a prova em Lean"
    ]
  },
  "benchmark-checklist": {
    "id": "benchmark-checklist",
    "pt": "Confere um número de performance antes de reportar: limite, ajuste, erros e repetibilidade.",
    "grupo": "verificacao",
    "cluster": "verificacao",
    "funciona": "parcial",
    "motivo": "Exige uptime, nproc, top e strace, que não existem no Windows nativo.",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "principle-explain-the-number",
      "poteto-mode",
      "poteto-help"
    ],
    "gatilho": [
      "/benchmark-checklist",
      "valide esse speedup",
      "esse número de performance é confiável?"
    ]
  },
  "tdd": {
    "id": "tdd",
    "pt": "Corrige bug com teste que falha antes e passa depois, quando o teste é barato.",
    "grupo": "codigo",
    "cluster": "verificacao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "/tdd",
      "escreve o teste que falha primeiro",
      "teste de regressão"
    ]
  },
  "blast-radius": {
    "id": "blast-radius",
    "pt": "Descobre o que uma mudança pode quebrar fora do diff e prova o fato que a torna segura.",
    "grupo": "revisao",
    "cluster": "verificacao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [
      "how",
      "why",
      "arena",
      "unslop"
    ],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "blast radius de X",
      "what could this break",
      "o que essa mudança quebra?"
    ]
  },
  "typescript-best-practices": {
    "id": "typescript-best-practices",
    "pt": "Regras de TypeScript para ler e editar qualquer .ts ou .tsx.",
    "grupo": "codigo",
    "cluster": "oficina",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [
      "principle-type-system-discipline",
      "principle-boundary-discipline"
    ],
    "chamado_por": [
      "principle-type-system-discipline",
      "poteto-help"
    ],
    "gatilho": [
      "/typescript-best-practices",
      "revisa esse arquivo TS"
    ]
  },
  "technical-writing": {
    "id": "technical-writing",
    "pt": "Padroniza docs, RFCs, READMEs e mensagens de commit com quatro camadas de estilo.",
    "grupo": "codigo",
    "cluster": "oficina",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [
      "unslop"
    ],
    "chamado_por": [
      "poteto-mode",
      "poteto-help"
    ],
    "gatilho": [
      "/technical-writing",
      "revisa esse README",
      "escreve a descrição do PR"
    ]
  },
  "unslop": {
    "id": "unslop",
    "pt": "Remove marcas de escrita de IA e mantém o significado e o tom.",
    "grupo": "codigo",
    "cluster": "oficina",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "automate-me",
      "blast-radius",
      "poteto-mode",
      "recall",
      "show-me-your-work",
      "teach",
      "technical-writing",
      "poteto-help"
    ],
    "gatilho": [
      "/unslop",
      "can we unslop and tighten the new changes?",
      "tira a cara de IA do texto"
    ]
  },
  "no-prose": {
    "id": "no-prose",
    "pt": "Audita textos de agentes, troca regra solta por código e apaga o que não se prova.",
    "grupo": "revisao",
    "cluster": "oficina",
    "funciona": "parcial",
    "motivo": "Varre .cursor/rules e .cursor/skills, que não existem no MCode, e exige judge de outro modelo.",
    "cursor_only": [
      ".cursor/rules/**",
      ".cursor/skills/**"
    ],
    "chama": [
      "principle-encode-lessons-in-structure",
      "poteto-mode"
    ],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "/no-prose",
      "corta a prosa dos arquivos de agente"
    ]
  },
  "no-comments": {
    "id": "no-comments",
    "pt": "Chama o revisor de comentários, aplica as correções aceitas e enquadra as restrições.",
    "grupo": "revisao",
    "cluster": "oficina",
    "funciona": "parcial",
    "motivo": "Precisa do subagente comment-sicko registrado e de spawn com subagent_type do Cursor.",
    "cursor_only": [
      "subagent_type comment-sicko",
      "subagent_type do Cursor"
    ],
    "chama": [
      "poteto-mode",
      "why",
      "architect",
      "principle-fix-root-causes",
      "principle-redesign-from-first-principles"
    ],
    "chamado_por": [
      "poteto-mode",
      "poteto-help"
    ],
    "gatilho": [
      "/no-comments",
      "tira os comentários antes da revisão"
    ]
  },
  "make-bot-ui": {
    "id": "make-bot-ui",
    "pt": "Monta uma página que acorda um bot por webhook, com chave segura e URL na rede local.",
    "grupo": "codigo",
    "cluster": "oficina",
    "funciona": "nao",
    "motivo": "Depende de Cursor Automations: update_state routine, api2.cursor.sh e painel do app.",
    "cursor_only": [
      "Cursor Automations (update_state routine)",
      "api2.cursor.sh/automations/webhook",
      "SendToUser secret-request",
      "painel de Routines do app do Cursor",
      "Cmd+Shift+I"
    ],
    "chama": [],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "/make-bot-ui",
      "crie uma página que acorda um bot",
      "publicar no tailscale"
    ]
  },
  "architect": {
    "id": "architect",
    "pt": "Desenha tipos e formatos de módulo antes de codar, e acompanha a implementação.",
    "grupo": "design",
    "cluster": "paralelismo",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [
      "arena"
    ],
    "chamado_por": [
      "poteto-mode",
      "figure-it-out",
      "no-comments",
      "poteto-help"
    ],
    "gatilho": [
      "/architect",
      "architect this",
      "design this"
    ]
  },
  "arena": {
    "id": "arena",
    "pt": "Compara N soluções paralelas na mesma tarefa e junta as melhores partes numa só.",
    "grupo": "playbook",
    "cluster": "paralelismo",
    "funciona": "parcial",
    "motivo": "Lê modelo por papel de ~/.cursor/rules e usa slugs nomeados e worktrees inexistentes no MCode.",
    "cursor_only": [
      "~/.cursor/rules/pstack-models.mdc",
      "Task tool com model slug nomeado",
      "git worktree ou /tmp",
      "subagent_type generalPurpose"
    ],
    "chama": [
      "poteto-mode",
      "principle-separate-before-serializing-shared-state",
      "principle-redesign-from-first-principles",
      "principle-prove-it-works"
    ],
    "chamado_por": [
      "architect",
      "figure-it-out",
      "interrogate",
      "setup-pstack",
      "blast-radius",
      "poteto-mode",
      "poteto-help"
    ],
    "gatilho": [
      "/arena",
      "arena this",
      "throw it in the arena"
    ]
  },
  "swarm": {
    "id": "swarm",
    "pt": "Dispara N trabalhadores em paralelo e devolve um relatório único.",
    "grupo": "playbook",
    "cluster": "paralelismo",
    "funciona": "parcial",
    "motivo": "Usa environment cloud, slugs nomeados e generalPurpose, que o MCode não tem.",
    "cursor_only": [
      "environment: cloud",
      "model slug nomeado",
      "subagent_type generalPurpose",
      "~/.cursor/rules/pstack-models.mdc"
    ],
    "chama": [
      "poteto-mode"
    ],
    "chamado_por": [
      "poteto-mode",
      "poteto-help"
    ],
    "gatilho": [
      "/swarm",
      "swarm this",
      "rode em paralelo e me dê um relatório"
    ]
  },
  "figure-it-out": {
    "id": "figure-it-out",
    "pt": "Desenha um playbook auditável quando nenhum serve, com rigor e trilha de decisões.",
    "grupo": "playbook",
    "cluster": "paralelismo",
    "funciona": "parcial",
    "motivo": "Usa todolist, worktrees e subagentes do Cursor; no MCode falta todolist e cloud worker.",
    "cursor_only": [
      "ferramenta de todolist do Cursor",
      "git worktree",
      "subagentes do Cursor"
    ],
    "chama": [
      "poteto-mode",
      "principle-prove-it-works",
      "principle-never-block-on-the-human",
      "principle-foundational-thinking",
      "architect",
      "arena",
      "principle-laziness-protocol",
      "principle-separate-before-serializing-shared-state",
      "principle-sequence-verifiable-units",
      "show-me-your-work",
      "principle-encode-lessons-in-structure"
    ],
    "chamado_por": [
      "poteto-mode",
      "poteto-help"
    ],
    "gatilho": [
      "/figure-it-out",
      "figure it out",
      "desenha um fluxo para isso"
    ]
  },
  "interrogate": {
    "id": "interrogate",
    "pt": "Manda adversários tentarem quebrar a mudança e só mantém achados comprovados.",
    "grupo": "revisao",
    "cluster": "paralelismo",
    "funciona": "parcial",
    "motivo": "Depende de worktrees, generalPurpose e slugs de modelo do painel do Cursor.",
    "cursor_only": [
      "subagent_type generalPurpose",
      "git worktree",
      "painel de revisores em ~/.cursor/rules"
    ],
    "chama": [
      "in-your-own-words",
      "arena"
    ],
    "chamado_por": [
      "poteto-mode",
      "poteto-help"
    ],
    "gatilho": [
      "/interrogate",
      "stress test this code",
      "find blind spots"
    ]
  },
  "how": {
    "id": "how",
    "pt": "Explica como um subsistema funciona, com modelo mental e fluxo de execução.",
    "grupo": "explicacao",
    "cluster": "explicacao",
    "funciona": "parcial",
    "motivo": "Manda um subagente com generalPurpose e readonly, que viram explore no MCode.",
    "cursor_only": [
      "subagent_type generalPurpose",
      "readonly: true"
    ],
    "chama": [],
    "chamado_por": [
      "teach",
      "blast-radius",
      "poteto-help"
    ],
    "gatilho": [
      "how does X work",
      "onde esse código deve morar?",
      "walk me through this subsystem"
    ]
  },
  "why": {
    "id": "why",
    "pt": "Responde por que algo foi construído assim, citando commits e PRs em vez do código.",
    "grupo": "explicacao",
    "cluster": "explicacao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "teach",
      "no-comments",
      "blast-radius",
      "poteto-help"
    ],
    "gatilho": [
      "why does X work this way",
      "why we picked Y",
      "por que essa decisão?"
    ]
  },
  "teach": {
    "id": "teach",
    "pt": "Explica um subsistema de forma simples, com diagramas passo a passo, e é uma conversa.",
    "grupo": "explicacao",
    "cluster": "explicacao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [
      "how",
      "why",
      "unslop"
    ],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "teach me this",
      "help me really understand X",
      "explica esse subsistema"
    ]
  },
  "bro": {
    "id": "bro",
    "pt": "Reescreve a última mensagem em palavras simples, sem jargão.",
    "grupo": "explicacao",
    "cluster": "explicacao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "ketchup",
      "poteto-help"
    ],
    "gatilho": [
      "/bro",
      "repete em português simples"
    ]
  },
  "in-your-own-words": {
    "id": "in-your-own-words",
    "pt": "Devolve o seu objetivo e o problema nas suas palavras, para o agente confirmar.",
    "grupo": "explicacao",
    "cluster": "explicacao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "interrogate",
      "poteto-help"
    ],
    "gatilho": [
      "/in-your-own-words",
      "confirma meu objetivo"
    ]
  },
  "reframe": {
    "id": "reframe",
    "pt": "Ensina o vocabulário expert do que você constrói e reescreve sua descrição com esses termos.",
    "grupo": "explicacao",
    "cluster": "explicacao",
    "funciona": "sim",
    "motivo": "",
    "cursor_only": [],
    "chama": [],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "/reframe",
      "como se chama isso na área?",
      "reescreve minha descrição com os termos certos"
    ]
  },
  "ketchup": {
    "id": "ketchup",
    "pt": "Põe o usuário a par do que mudou na conversa, em palavras simples, com as decisões pendentes.",
    "grupo": "contexto",
    "cluster": "explicacao",
    "funciona": "parcial",
    "motivo": "Cita o /visualize do Cursor e o estado de PR/CI para montar o resumo.",
    "cursor_only": [
      "/visualize do Cursor",
      "estado de PR/CI do Cursor"
    ],
    "chama": [
      "bro"
    ],
    "chamado_por": [
      "ketchup-video",
      "poteto-help"
    ],
    "gatilho": [
      "/ketchup",
      "me atualiza do que mudou"
    ]
  },
  "ketchup-video": {
    "id": "ketchup-video",
    "pt": "Entrega o resumo do ketchup como vídeo de slides com legendas.",
    "grupo": "contexto",
    "cluster": "explicacao",
    "funciona": "parcial",
    "motivo": "Exige renderizar mp4 com legendas queimadas; ffmpeg não vem pronto no MCode.",
    "cursor_only": [],
    "chama": [
      "ketchup"
    ],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "/ketchup-video",
      "me atualiza em vídeo"
    ]
  },
  "recall": {
    "id": "recall",
    "pt": "Remonta o contexto do seu trabalho recente e devolve um resumo curto do estado atual.",
    "grupo": "contexto",
    "cluster": "explicacao",
    "funciona": "parcial",
    "motivo": "Lê transcritos em ~/.cursor/projects/<slug>/, caminho que o MCode não usa.",
    "cursor_only": [
      "~/.cursor/projects/<slug>/agent-transcripts/"
    ],
    "chama": [
      "poteto-mode",
      "unslop",
      "automate-me"
    ],
    "chamado_por": [
      "poteto-help"
    ],
    "gatilho": [
      "recall my work on X",
      "catch me up",
      "where did I leave off"
    ]
  },
  "show-me-your-work": {
    "id": "show-me-your-work",
    "pt": "Guarda as decisões num log TSV com motivo e evidência, revisável depois.",
    "grupo": "contexto",
    "cluster": "explicacao",
    "funciona": "parcial",
    "motivo": "Usa scripts/log.sh (bash) e transcritos em ~/.cursor/projects, fora do padrão MCode/Windows.",
    "cursor_only": [
      "scripts/log.sh (bash)",
      "transcritos em ~/.cursor/projects/",
      "subagente de outro fornecedor de modelo"
    ],
    "chama": [
      "unslop",
      "principle-encode-lessons-in-structure",
      "poteto-mode"
    ],
    "chamado_por": [
      "figure-it-out",
      "poteto-mode",
      "poteto-help"
    ],
    "gatilho": [
      "/show-me-your-work",
      "keep a decision trail",
      "registra as decisões"
    ]
  }
};

export const BLOCOS = [
  {
    "id": "principios",
    "nome": "Praça dos Princípios",
    "icone": "🏛️",
    "cor": "#e0a33e",
    "resumo": "Doze regras de como pensar antes de escrever: tipos, domínio, premissas e experiência.",
    "skills": [
      "principle-foundational-thinking",
      "principle-model-the-domain",
      "principle-type-system-discipline",
      "principle-attack-the-premise",
      "principle-redesign-from-first-principles",
      "principle-exhaust-the-design-space",
      "principle-experience-first",
      "principle-never-block-on-the-human",
      "principle-laziness-protocol",
      "principle-subtract-before-you-add",
      "principle-minimize-reader-load",
      "principle-fix-root-causes"
    ]
  },
  {
    "id": "execucao",
    "nome": "Bairro da Execução",
    "icone": "⚙️",
    "cor": "#5b9bd5",
    "resumo": "Doze regras de como entregar: provar, sequenciar, construir a ferramenta e poupar o contexto.",
    "skills": [
      "principle-prove-it-works",
      "principle-sequence-verifiable-units",
      "principle-build-the-lever",
      "principle-encode-lessons-in-structure",
      "principle-guard-the-context-window",
      "principle-make-operations-idempotent",
      "principle-separate-before-serializing-shared-state",
      "principle-migrate-callers-then-delete-legacy-apis",
      "principle-outcome-oriented-execution",
      "principle-boundary-discipline",
      "principle-explain-the-number",
      "principle-test-behavior-not-implementation"
    ]
  },
  {
    "id": "modo",
    "nome": "Torre do Modo",
    "icone": "🗼",
    "cor": "#6fbf73",
    "resumo": "Como o agente trabalha: o modo poteto, o guia, a configuração de modelos e o aprendizado com a conversa.",
    "skills": [
      "poteto-mode",
      "poteto-help",
      "setup-pstack",
      "automate-me",
      "reflect",
      "correct",
      "sharpen"
    ]
  },
  {
    "id": "verificacao",
    "nome": "Laboratório de Verificação",
    "icone": "🔬",
    "cor": "#c96f9b",
    "resumo": "Provar que funciona de verdade: testes, skills de verificação, prova formal e medição de performance.",
    "skills": [
      "create-verification-skill",
      "maintain-verification-skill",
      "create-formal-verification-skill",
      "maintain-formal-verification-skill",
      "statechart",
      "benchmark-checklist",
      "tdd",
      "blast-radius"
    ]
  },
  {
    "id": "oficina",
    "nome": "Oficina de Código e Texto",
    "icone": "✍️",
    "cor": "#8f7bd9",
    "resumo": "O acabamento: tipos do TypeScript, texto sem cara de IA, docs padronizadas e revisão de comentários.",
    "skills": [
      "typescript-best-practices",
      "technical-writing",
      "unslop",
      "no-prose",
      "no-comments",
      "make-bot-ui"
    ]
  },
  {
    "id": "paralelismo",
    "nome": "Ponte do Paralelismo",
    "icone": "🌉",
    "cor": "#e8825a",
    "resumo": "Várias tentativas ao mesmo tempo: desenho de módulos, arena, enxame e revisão adversarial.",
    "skills": [
      "architect",
      "arena",
      "swarm",
      "figure-it-out",
      "interrogate"
    ]
  },
  {
    "id": "explicacao",
    "nome": "Casa de Explicação e Contexto",
    "icone": "📚",
    "cor": "#4fb3bf",
    "resumo": "Entender e retomar: como funciona, por que foi assim, ensinar, traduzir jargão e reconstruir o contexto.",
    "skills": [
      "how",
      "why",
      "teach",
      "bro",
      "in-your-own-words",
      "reframe",
      "ketchup",
      "ketchup-video",
      "recall",
      "show-me-your-work"
    ]
  }
];

export const ARESTAS = [
  {
    "de": "poteto-mode",
    "para": "architect",
    "tipo": "invoca",
    "nota": "Roteia código que cruza fronteira de função para o desenho de forma"
  },
  {
    "de": "poteto-mode",
    "para": "arena",
    "tipo": "invoca",
    "nota": "Usa arena como bakeoff quando o design é contestado"
  },
  {
    "de": "poteto-mode",
    "para": "swarm",
    "tipo": "invoca",
    "nota": "Manda trabalho paralelo para o swarm"
  },
  {
    "de": "poteto-mode",
    "para": "interrogate",
    "tipo": "invoca",
    "nota": "Chama interrogate em design contestado"
  },
  {
    "de": "poteto-mode",
    "para": "unslop",
    "tipo": "invoca",
    "nota": "Passa toda resposta e prosa pelo unslop"
  },
  {
    "de": "poteto-mode",
    "para": "technical-writing",
    "tipo": "invoca",
    "nota": "Usa o padrão de docs, PRs e commits"
  },
  {
    "de": "poteto-mode",
    "para": "no-comments",
    "tipo": "invoca",
    "nota": "Roda no-comments antes da revisão"
  },
  {
    "de": "poteto-mode",
    "para": "show-me-your-work",
    "tipo": "invoca",
    "nota": "Liga log de decisões em trabalho longo"
  },
  {
    "de": "poteto-mode",
    "para": "benchmark-checklist",
    "tipo": "invoca",
    "nota": "Exige vetar todo número medido"
  },
  {
    "de": "poteto-mode",
    "para": "figure-it-out",
    "tipo": "invoca",
    "nota": "Roteia trabalho sem playbook para figura-it-out"
  },
  {
    "de": "poteto-mode",
    "para": "principle-prove-it-works",
    "tipo": "alimenta",
    "nota": "Princípio do modo que fundamenta a verificação final"
  },
  {
    "de": "poteto-mode",
    "para": "principle-laziness-protocol",
    "tipo": "alimenta",
    "nota": "Princípio central do modo: cortar antes de criar"
  },
  {
    "de": "poteto-mode",
    "para": "principle-sequence-verifiable-units",
    "tipo": "invoca",
    "nota": "Citado pelo id no índice de princípios do modo"
  },
  {
    "de": "poteto-mode",
    "para": "principle-guard-the-context-window",
    "tipo": "alimenta",
    "nota": "Princípio de delegação que governa o fan-out"
  },
  {
    "de": "architect",
    "para": "arena",
    "tipo": "substitui",
    "nota": "Em design grande, arena substitui o esboço único"
  },
  {
    "de": "arena",
    "para": "poteto-mode",
    "tipo": "exige",
    "nota": "Pega o nível de raciocínio por papel na seção Subagents"
  },
  {
    "de": "arena",
    "para": "principle-separate-before-serializing-shared-state",
    "tipo": "exige",
    "nota": "Cada candidato ganha worktree ou diretório próprio"
  },
  {
    "de": "arena",
    "para": "principle-redesign-from-first-principles",
    "tipo": "exige",
    "nota": "Enxerta à mão no base, sem colagem mecânica"
  },
  {
    "de": "arena",
    "para": "principle-prove-it-works",
    "tipo": "exige",
    "nota": "Verifica o artefato sintetizado como qualquer saída"
  },
  {
    "de": "swarm",
    "para": "poteto-mode",
    "tipo": "exige",
    "nota": "Pega o modelo e o nível de raciocínio dos subagentes"
  },
  {
    "de": "interrogate",
    "para": "arena",
    "tipo": "invoca",
    "nota": "Roda fases A e B da arena com briefs adversariais"
  },
  {
    "de": "interrogate",
    "para": "in-your-own-words",
    "tipo": "invoca",
    "nota": "Declara a intenção com a skill de objetivo"
  },
  {
    "de": "figure-it-out",
    "para": "poteto-mode",
    "tipo": "exige",
    "nota": "Lê a seção Principles do poteto-mode no início"
  },
  {
    "de": "figure-it-out",
    "para": "architect",
    "tipo": "invoca",
    "nota": "Roda architect em decisão de design de mão única"
  },
  {
    "de": "figure-it-out",
    "para": "show-me-your-work",
    "tipo": "invoca",
    "nota": "Mantém a trilha de decisões do run"
  },
  {
    "de": "figure-it-out",
    "para": "principle-encode-lessons-in-structure",
    "tipo": "exige",
    "nota": "Codifica correção recorrente como gate, lint ou script"
  },
  {
    "de": "no-comments",
    "para": "poteto-mode",
    "tipo": "exige",
    "nota": "Pega o nível de raciocínio do subagente revisor"
  },
  {
    "de": "no-comments",
    "para": "architect",
    "tipo": "invoca",
    "nota": "Roda architect uma vez quando o fix muda a forma"
  },
  {
    "de": "no-comments",
    "para": "why",
    "tipo": "invoca",
    "nota": "Roda why em comentário ambíguo antes de decidir"
  },
  {
    "de": "no-comments",
    "para": "principle-fix-root-causes",
    "tipo": "exige",
    "nota": "Exige fix de causa raiz, sem guarda de sintoma"
  },
  {
    "de": "no-prose",
    "para": "principle-encode-lessons-in-structure",
    "tipo": "exige",
    "nota": "Codifica a regra antes de apagar a prosa"
  },
  {
    "de": "no-prose",
    "para": "poteto-mode",
    "tipo": "exige",
    "nota": "Segue o playbook Eval para cegueira e notas"
  },
  {
    "de": "teach",
    "para": "how",
    "tipo": "invoca",
    "nota": "Roda how para entender como funciona"
  },
  {
    "de": "teach",
    "para": "why",
    "tipo": "invoca",
    "nota": "Roda why para entender o motivo do desenho"
  },
  {
    "de": "teach",
    "para": "unslop",
    "tipo": "exige",
    "nota": "Escreve cada resposta pelo unslop"
  },
  {
    "de": "blast-radius",
    "para": "arena",
    "tipo": "invoca",
    "nota": "Mudança larga vira arena com perguntas a vários modelos"
  },
  {
    "de": "blast-radius",
    "para": "unslop",
    "tipo": "exige",
    "nota": "Escreve o relatório pelo unslop"
  },
  {
    "de": "principle-explain-the-number",
    "para": "benchmark-checklist",
    "tipo": "invoca",
    "nota": "Manda rodar o checklist para número de performance"
  },
  {
    "de": "principle-type-system-discipline",
    "para": "typescript-best-practices",
    "tipo": "invoca",
    "nota": "Aponta a skill de TypeScript para a sintaxe"
  },
  {
    "de": "typescript-best-practices",
    "para": "principle-type-system-discipline",
    "tipo": "exige",
    "nota": "Aplica o princípio de tipos antes das regras"
  },
  {
    "de": "setup-pstack",
    "para": "arena",
    "tipo": "exige",
    "nota": "Reusa as famílias de modelo definidas na arena"
  },
  {
    "de": "setup-pstack",
    "para": "create-verification-skill",
    "tipo": "invoca",
    "nota": "Oferece gerar a skill de verificação do projeto"
  },
  {
    "de": "setup-pstack",
    "para": "create-formal-verification-skill",
    "tipo": "invoca",
    "nota": "Oferece gerar a verificação formal do projeto"
  },
  {
    "de": "create-formal-verification-skill",
    "para": "statechart",
    "tipo": "invoca",
    "nota": "Manda ler cada resultado TLA+ com o statechart"
  },
  {
    "de": "create-verification-skill",
    "para": "maintain-verification-skill",
    "tipo": "invoca",
    "nota": "Entrega ao loop de manutenção a skill gerada"
  }
];

export const PLAYBOOKS = [
  {
    "id": "investigation",
    "nome": "Investigação",
    "pt": "Pergunta só de leitura: como X funciona, por que Y foi feito assim."
  },
  {
    "id": "bug-fix",
    "nome": "Correção de bug",
    "pt": "Reproduz, acha a causa raiz e corrige com evidência de execução."
  },
  {
    "id": "perf-issue",
    "nome": "Performance",
    "pt": "Rastreia uma lentidão medida e melhora contra uma linha de base."
  },
  {
    "id": "hillclimb",
    "nome": "Subida de montanha",
    "pt": "Melhora um número de forma científica, um commit por vitória."
  },
  {
    "id": "runtime-forensics",
    "nome": "Perícia em execução",
    "pt": "Diagnostica sintoma ao vivo: vazamento, CPU ociosa, engasgo."
  },
  {
    "id": "trace-forensics",
    "nome": "Perícia em rastro",
    "pt": "Diagnostica um perfil capturado: cpuprofile, trace, heap."
  },
  {
    "id": "feature",
    "nome": "Funcionalidade",
    "pt": "Comportamento novo a partir de um formato de dados nomeado."
  },
  {
    "id": "refactoring",
    "nome": "Refatoração",
    "pt": "Mudança de estrutura que preserva o comportamento."
  },
  {
    "id": "prototype",
    "nome": "Protótipo",
    "pt": "Rascunho descartável para decidir design ou dúvida empírica."
  },
  {
    "id": "visual-parity",
    "nome": "Paridade visual",
    "pt": "Equivalência pixel a pixel entre duas implementações de UI."
  },
  {
    "id": "authoring-a-skill",
    "nome": "Escrever skill",
    "pt": "Como escrever ou editar um SKILL.md."
  },
  {
    "id": "eval",
    "nome": "Avaliação",
    "pt": "Mede como uma mudança de skill ou prompt afeta o agente."
  },
  {
    "id": "autonomous-run",
    "nome": "Execução autônoma",
    "pt": "Trabalho longo sem supervisão, com trilha de decisão."
  },
  {
    "id": "autopilot-full",
    "nome": "Piloto automático total",
    "pt": "Leva a tarefa até o fim, com verificação e entrega."
  },
  {
    "id": "autopilot-stack",
    "nome": "Piloto automático da pilha",
    "pt": "Empilha e entrega mudanças dependentes em ordem."
  },
  {
    "id": "babysit",
    "nome": "Babá de execução",
    "pt": "Acompanha uma execução longa e resolve bloqueios."
  },
  {
    "id": "multi-phase-plan",
    "nome": "Plano em fases",
    "pt": "Divide um trabalho grande em fases verificáveis."
  },
  {
    "id": "opening-a-pr",
    "nome": "Abrir PR",
    "pt": "Prepara a descrição e a evidência para revisão."
  },
  {
    "id": "pause-safely",
    "nome": "Pausar com segurança",
    "pt": "Encerra deixando o estado recuperável."
  },
  {
    "id": "session-pickup",
    "nome": "Retomar sessão",
    "pt": "Reconstrói o contexto e continua de onde parou."
  },
  {
    "id": "shipping",
    "nome": "Entregar",
    "pt": "Última milha: verificação final, changelog e publicação."
  },
  {
    "id": "worktree-cleanup",
    "nome": "Limpeza de worktree",
    "pt": "Remove worktrees e ramos temporários."
  }
];

export const RESUMO = {
  "total": 60,
  "sim": 37,
  "parcial": 22,
  "nao": 1,
  "blocos": 7,
  "arestas": 45
};
