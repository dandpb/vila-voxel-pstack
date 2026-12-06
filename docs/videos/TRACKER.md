# Tracker de Produção — Vídeos das 60 Skills (Vila pstack)

Checklist mestre para acompanhar e retomar a produção dos vídeos curtos (`9:16`) das **60 skills** do ecossistema **pstack**.  
Processo detalhado, padrões técnicos e lições aprendidas: [PLAYBOOK.md](./PLAYBOOK.md).

## Progresso Geral

- **Total de skills:** `60` (`37 sim`, `22 parcial`, `1 nao` no MiniMax Code)
- **Publicados na Vila (`[✅]`):** `1 / 60` (`tdd`)
- **Roteiros em revisão (`[~]`):** `4 / 60` (Onda 1: `poteto-mode`, `architect`, `blast-radius`, `unslop`)
- **Roteiros aprovados aguardando render (`[✓]`):** `0 / 60`
- **Renderizados aguardando integração (`[▶]`):** `0 / 60`
- **Pendentes (`[ ]`):** `55 / 60`

### Legenda de Status
- `[ ]` **Pendente** — ainda sem história/roteiro escrito
- `[~]` **Roteiro em revisão** — história e falas criadas em `docs/videos/scripts/<id>.md`, aguardando ok
- `[✓]` **Roteiro aprovado** — pronto para gerar TTS, stills e render 3D em lote
- `[▶]` **Renderizado / QA** — MP4/poster gerados e aprovados em QA, falta registrar em `src/data/videos.js`
- `[✅]` **Publicado** — MP4 em `public/videos/`, registrado em `src/data/videos.js`, validado com `npm run check`, `npm run build` e navegador

---

## Piloto — Referência Validada (`1`)

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tdd` | Laboratório de Verificação | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (9.3/10)** | [scripts/tdd.md](./scripts/tdd.md) |

---

## Onda 1 — Jornada Principal do Grafo (`4`)

Fecha a "jornada típica" de 5 skills destacada no mapa de interações (`poteto-mode → architect → tdd → blast-radius → unslop`).

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `poteto-mode` | Torre do Modo | `parcial` | ✅ | ⬜ | ⬜ | ⬜ | `[~]` Roteiro em revisão | [scripts/poteto-mode.md](./scripts/poteto-mode.md) |
| `architect` | Ponte do Paralelismo | `sim` | ✅ | ⬜ | ⬜ | ⬜ | `[~]` Roteiro em revisão | [scripts/architect.md](./scripts/architect.md) |
| `blast-radius` | Laboratório de Verificação | `sim` | ✅ | ⬜ | ⬜ | ⬜ | `[~]` Roteiro em revisão | [scripts/blast-radius.md](./scripts/blast-radius.md) |
| `unslop` | Oficina de Código e Texto | `sim` | ✅ | ⬜ | ⬜ | ⬜ | `[~]` Roteiro em revisão | [scripts/unslop.md](./scripts/unslop.md) |

---

## Onda 2 — Paralelismo & Explicação Core (`7`)

Skills de alto uso para dividir trabalho em subagentes/arenas e investigar/explicar código existente.

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `swarm` | Ponte do Paralelismo | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `arena` | Ponte do Paralelismo | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `interrogate` | Ponte do Paralelismo | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `figure-it-out` | Ponte do Paralelismo | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `how` | Casa de Explicação e Contexto | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `why` | Casa de Explicação e Contexto | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `teach` | Casa de Explicação e Contexto | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |

---

## Onda 3 — Modo, Guia & Oficina Prática (`10`)

Configuração de fluxo pessoal, roteamento, TypeScript, documentação e limpeza de prosa/comentários.

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `poteto-help` | Torre do Modo | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `setup-pstack` | Torre do Modo | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `automate-me` | Torre do Modo | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `reflect` | Torre do Modo | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `correct` | Torre do Modo | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `sharpen` | Torre do Modo | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `typescript-best-practices` | Oficina de Código e Texto | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `technical-writing` | Oficina de Código e Texto | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `no-prose` | Oficina de Código e Texto | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `no-comments` | Oficina de Código e Texto | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |

---

## Onda 4 — Verificação Avançada & Contexto (`13`)

Provas executáveis/formais, benchmarks, tradução de vocabulário e retomada de contexto entre sessões.

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `create-verification-skill` | Laboratório de Verificação | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `maintain-verification-skill` | Laboratório de Verificação | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `create-formal-verification-skill` | Laboratório de Verificação | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `maintain-formal-verification-skill` | Laboratório de Verificação | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `statechart` | Laboratório de Verificação | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `benchmark-checklist` | Laboratório de Verificação | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `bro` | Casa de Explicação e Contexto | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `in-your-own-words` | Casa de Explicação e Contexto | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `reframe` | Casa de Explicação e Contexto | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `ketchup` | Casa de Explicação e Contexto | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `ketchup-video` | Casa de Explicação e Contexto | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `recall` | Casa de Explicação e Contexto | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `show-me-your-work` | Casa de Explicação e Contexto | `parcial` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |

---

## Onda 5 — Praça dos Princípios (`12`)

Princípios fundacionais de pensamento e design antes de escrever código. Sugestão de formato visual: micro-parábolas rápidas (`30–35 s`) comparando "como costuma dar errado" vs. "regra aplicada".

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `principle-foundational-thinking` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-model-the-domain` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-type-system-discipline` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-attack-the-premise` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-redesign-from-first-principles` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-exhaust-the-design-space` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-experience-first` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-never-block-on-the-human` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-laziness-protocol` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-subtract-before-you-add` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-minimize-reader-load` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-fix-root-causes` | Praça dos Princípios | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |

---

## Onda 6 — Bairro da Execução (`12`)

Princípios de entrega disciplinada, verificação real, automação e idempotência.

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `principle-prove-it-works` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-sequence-verifiable-units` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-build-the-lever` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-encode-lessons-in-structure` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-guard-the-context-window` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-make-operations-idempotent` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-separate-before-serializing-shared-state` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-migrate-callers-then-delete-legacy-apis` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-outcome-oriented-execution` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-boundary-discipline` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-explain-the-number` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |
| `principle-test-behavior-not-implementation` | Bairro da Execução | `sim` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |

---

## Onda 7 — Caso Especial (`1`)

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `make-bot-ui` | Oficina de Código e Texto | `nao` | ⬜ | ⬜ | ⬜ | ⬜ | `[ ]` Pendente | — |

*(Observação para `make-bot-ui`: explicar a ideia de página webhook que acorda um bot com segurança e deixar transparente que a implementação depende de Cursor Automations e não roda aqui.)*

---

## Diário de Handoff / Sessões

| Data | O que foi feito | Estado após a sessão | Próximo passo recomendado |
| --- | --- | --- | --- |
| `2026-12-05` | Piloto `tdd` renderizado (`5.63 MB`, `39.47 s`, `-14.9 LUFS`), integrado na sala 3D + modal 9:16 e aprovado na Rodada 4 (`5.6 → 9.3/10`). Criados [PLAYBOOK.md](./PLAYBOOK.md), este `TRACKER.md`, arquivo do piloto `tdd.md` e os **4 roteiros da Onda 1** (`poteto-mode`, `architect`, `blast-radius`, `unslop`). | `1/60` publicado · `4/60` roteiros prontos para revisão · `55/60` pendentes | Revisar os 4 roteiros da Onda 1; após ok do usuário, marcar `[✓]` e renderizar a Onda 1 em lote (parametrizando o estúdio reutilizável) ou seguir escrevendo os roteiros da Onda 2 (`swarm`, `arena`, `interrogate`, `figure-it-out`, `how`, `why`, `teach`). |
