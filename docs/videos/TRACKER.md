# Tracker de Produção — Vídeos das 60 Skills (Vila pstack)

Checklist mestre para acompanhar e retomar a produção dos vídeos curtos (`9:16`) das **60 skills** do ecossistema **pstack**.  
Processo detalhado, padrões técnicos e lições aprendidas: [PLAYBOOK.md](./PLAYBOOK.md).

## Progresso Geral

- **Total de skills:** `60` (`37 sim`, `22 parcial`, `1 nao` no MiniMax Code)
- **Publicados na Vila (`[✅]`):** `60 / 60` (`tdd`, `poteto-mode`, `architect`, `blast-radius`, `unslop`, `swarm`, `arena`, `interrogate`, `figure-it-out`, `how`, `why`, `teach`, `poteto-help`, `setup-pstack`, `automate-me`, `reflect`, `correct`, `sharpen`, `typescript-best-practices`, `technical-writing`, `no-prose`, `no-comments`, `create-verification-skill`, `maintain-verification-skill`, `create-formal-verification-skill`, `maintain-formal-verification-skill`, `statechart`, `benchmark-checklist`, `bro`, `in-your-own-words`, `reframe`, `ketchup`, `ketchup-video`, `recall`, `show-me-your-work`, `principle-foundational-thinking`, `principle-model-the-domain`, `principle-type-system-discipline`, `principle-attack-the-premise`, `principle-redesign-from-first-principles`, `principle-exhaust-the-design-space`, `principle-experience-first`, `principle-never-block-on-the-human`, `principle-laziness-protocol`, `principle-subtract-before-you-add`, `principle-minimize-reader-load`, `principle-fix-root-causes`, `principle-prove-it-works`, `principle-sequence-verifiable-units`, `principle-build-the-lever`, `principle-encode-lessons-in-structure`, `principle-guard-the-context-window`, `principle-make-operations-idempotent`, `principle-separate-before-serializing-shared-state`, `principle-migrate-callers-then-delete-legacy-apis`, `principle-outcome-oriented-execution`, `principle-boundary-discipline`, `principle-explain-the-number`, `principle-test-behavior-not-implementation`, `make-bot-ui` — **Todas as 60 skills / Ondas 1–7 100% concluídas**)
- **Roteiros em revisão (`[~]`):** `0 / 60`
- **Roteiros aprovados aguardando render (`[✓]`):** `0 / 60`
- **Integrados aguardando revisão independente (`[▶]`):** `0 / 60`
- **Pendentes de roteiro (`[ ]`):** `0 / 60`

### Legenda de Status
- `[ ]` **Pendente** — ainda sem história/roteiro escrito
- `[~]` **Roteiro em revisão** — história e falas criadas em `docs/videos/scripts/<id>.md`, aguardando ok
- `[✓]` **Roteiro aprovado** — pronto para gerar TTS, stills e render 3D em lote
- `[▶]` **Renderizado / Em revisão** — MP4/poster gerados, aprovados em QA e integrados localmente, aguardando revisão crítica independente e commit
- `[✅]` **Publicado** — aprovado em revisão independente (`≥ 9/10`), validado com `npm run check`, `npm run build` e navegador, e pronto para commit/push

---

## Piloto — Referência Validada (`1`)

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tdd` | Laboratório de Verificação | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (5.16 MB · 9.3/10)** | [scripts/tdd.md](./scripts/tdd.md) |

---

## Onda 1 — Jornada Principal do Grafo (`4`)

Fecha a "jornada típica" de 5 skills destacada no mapa de interações (`poteto-mode → architect → tdd → blast-radius → unslop`).

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `poteto-mode` | Torre do Modo | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.01 MB)** | [scripts/poteto-mode.md](./scripts/poteto-mode.md) |
| `architect` | Ponte do Paralelismo | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.85 MB)** | [scripts/architect.md](./scripts/architect.md) |
| `blast-radius` | Laboratório de Verificação | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.27 MB)** | [scripts/blast-radius.md](./scripts/blast-radius.md) |
| `unslop` | Oficina de Código e Texto | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.34 MB)** | [scripts/unslop.md](./scripts/unslop.md) |

---

## Onda 2 — Paralelismo & Explicação Core (`7`)

Skills de alto uso para dividir trabalho em subagentes/arenas e investigar/explicar código existente.

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `swarm` | Ponte do Paralelismo | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.20 MB)** | [scripts/swarm.md](./scripts/swarm.md) |
| `arena` | Ponte do Paralelismo | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.24 MB · 9.8/10)** | [scripts/arena.md](./scripts/arena.md) |
| `interrogate` | Ponte do Paralelismo | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.47 MB · 9.8/10)** | [scripts/interrogate.md](./scripts/interrogate.md) |
| `figure-it-out` | Ponte do Paralelismo | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.38 MB · 9.8/10)** | [scripts/figure-it-out.md](./scripts/figure-it-out.md) |
| `how` | Casa de Explicação e Contexto | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.26 MB · 9.8/10)** | [scripts/how.md](./scripts/how.md) |
| `why` | Casa de Explicação e Contexto | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.33 MB · 9.8/10)** | [scripts/why.md](./scripts/why.md) |
| `teach` | Casa de Explicação e Contexto | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.31 MB · 9.8/10)** | [scripts/teach.md](./scripts/teach.md) |

---

## Onda 3 — Modo, Guia & Oficina Prática (`10`)

Configuração de fluxo pessoal, roteamento, TypeScript, documentação e limpeza de prosa/comentários.

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `poteto-help` | Torre do Modo | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.05 MB · 9.6/10)** | [scripts/poteto-help.md](./scripts/poteto-help.md) |
| `setup-pstack` | Torre do Modo | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.19 MB · 9.6/10)** | [scripts/setup-pstack.md](./scripts/setup-pstack.md) |
| `automate-me` | Torre do Modo | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (3.91 MB · 9.6/10)** | [scripts/automate-me.md](./scripts/automate-me.md) |
| `reflect` | Torre do Modo | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.06 MB · 9.6/10)** | [scripts/reflect.md](./scripts/reflect.md) |
| `correct` | Torre do Modo | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (3.96 MB · 9.6/10)** | [scripts/correct.md](./scripts/correct.md) |
| `sharpen` | Torre do Modo | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.18 MB · 9.6/10)** | [scripts/sharpen.md](./scripts/sharpen.md) |
| `typescript-best-practices` | Oficina de Código e Texto | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.13 MB · 9.7/10)** | [scripts/typescript-best-practices.md](./scripts/typescript-best-practices.md) |
| `technical-writing` | Oficina de Código e Texto | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.04 MB · 9.7/10)** | [scripts/technical-writing.md](./scripts/technical-writing.md) |
| `no-prose` | Oficina de Código e Texto | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.24 MB · 9.7/10)** | [scripts/no-prose.md](./scripts/no-prose.md) |
| `no-comments` | Oficina de Código e Texto | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.18 MB · 9.7/10)** | [scripts/no-comments.md](./scripts/no-comments.md) |

---

## Onda 4 — Verificação Avançada & Contexto (`13`)

Provas executáveis/formais, benchmarks, tradução de vocabulário e retomada de contexto entre sessões.

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `create-verification-skill` | Laboratório de Verificação | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.24 MB · 9.5/10)** | [scripts/create-verification-skill.md](./scripts/create-verification-skill.md) |
| `maintain-verification-skill` | Laboratório de Verificação | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.10 MB · 9.5/10)** | [scripts/maintain-verification-skill.md](./scripts/maintain-verification-skill.md) |
| `create-formal-verification-skill` | Laboratório de Verificação | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.26 MB · 9.5/10)** | [scripts/create-formal-verification-skill.md](./scripts/create-formal-verification-skill.md) |
| `maintain-formal-verification-skill` | Laboratório de Verificação | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.28 MB · 9.5/10)** | [scripts/maintain-formal-verification-skill.md](./scripts/maintain-formal-verification-skill.md) |
| `statechart` | Laboratório de Verificação | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.06 MB · 9.5/10)** | [scripts/statechart.md](./scripts/statechart.md) |
| `benchmark-checklist` | Laboratório de Verificação | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.22 MB · 9.5/10)** | [scripts/benchmark-checklist.md](./scripts/benchmark-checklist.md) |
| `bro` | Casa de Explicação e Contexto | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.32 MB · 9.6/10)** | [scripts/bro.md](./scripts/bro.md) |
| `in-your-own-words` | Casa de Explicação e Contexto | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (3.91 MB · 9.6/10)** | [scripts/in-your-own-words.md](./scripts/in-your-own-words.md) |
| `reframe` | Casa de Explicação e Contexto | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.11 MB · 9.6/10)** | [scripts/reframe.md](./scripts/reframe.md) |
| `ketchup` | Casa de Explicação e Contexto | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.12 MB · 9.6/10)** | [scripts/ketchup.md](./scripts/ketchup.md) |
| `ketchup-video` | Casa de Explicação e Contexto | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (4.12 MB · 9.6/10)** | [scripts/ketchup-video.md](./scripts/ketchup-video.md) |
| `recall` | Casa de Explicação e Contexto | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (3.99 MB · 9.6/10)** | [scripts/recall.md](./scripts/recall.md) |
| `show-me-your-work` | Casa de Explicação e Contexto | `parcial` | ✅ | ✅ | ✅ | ✅ | `[✅]` **Publicado (3.99 MB · 9.6/10)** | [scripts/show-me-your-work.md](./scripts/show-me-your-work.md) |

---

## Onda 5 — Praça dos Princípios (`12`)

Princípios fundacionais de pensamento e design antes de escrever código. Formato visual: micro-parábolas rápidas comparando "como costuma dar errado" vs. "regra aplicada".

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `principle-foundational-thinking` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.60 MB · 9.6/10) | [scripts/principle-foundational-thinking.md](./scripts/principle-foundational-thinking.md) |
| `principle-model-the-domain` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.47 MB · 9.6/10) | [scripts/principle-model-the-domain.md](./scripts/principle-model-the-domain.md) |
| `principle-type-system-discipline` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.51 MB · 9.6/10) | [scripts/principle-type-system-discipline.md](./scripts/principle-type-system-discipline.md) |
| `principle-attack-the-premise` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.44 MB · 9.6/10) | [scripts/principle-attack-the-premise.md](./scripts/principle-attack-the-premise.md) |
| `principle-redesign-from-first-principles` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.49 MB · 9.6/10) | [scripts/principle-redesign-from-first-principles.md](./scripts/principle-redesign-from-first-principles.md) |
| `principle-exhaust-the-design-space` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.48 MB · 9.6/10) | [scripts/principle-exhaust-the-design-space.md](./scripts/principle-exhaust-the-design-space.md) |
| `principle-experience-first` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.23 MB · 9.6/10) | [scripts/principle-experience-first.md](./scripts/principle-experience-first.md) |
| `principle-never-block-on-the-human` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.57 MB · 9.6/10) | [scripts/principle-never-block-on-the-human.md](./scripts/principle-never-block-on-the-human.md) |
| `principle-laziness-protocol` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.53 MB · 9.6/10) | [scripts/principle-laziness-protocol.md](./scripts/principle-laziness-protocol.md) |
| `principle-subtract-before-you-add` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.54 MB · 9.6/10) | [scripts/principle-subtract-before-you-add.md](./scripts/principle-subtract-before-you-add.md) |
| `principle-minimize-reader-load` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.60 MB · 9.6/10) | [scripts/principle-minimize-reader-load.md](./scripts/principle-minimize-reader-load.md) |
| `principle-fix-root-causes` | Praça dos Princípios | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.50 MB · 9.6/10) | [scripts/principle-fix-root-causes.md](./scripts/principle-fix-root-causes.md) |

---

## Onda 6 — Bairro da Execução (`12`)

Princípios de entrega disciplinada, verificação real, automação e idempotência.

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `principle-prove-it-works` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.55 MB · 9.6/10) | [scripts/principle-prove-it-works.md](./scripts/principle-prove-it-works.md) |
| `principle-sequence-verifiable-units` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.44 MB · 9.6/10) | [scripts/principle-sequence-verifiable-units.md](./scripts/principle-sequence-verifiable-units.md) |
| `principle-build-the-lever` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.45 MB · 9.6/10) | [scripts/principle-build-the-lever.md](./scripts/principle-build-the-lever.md) |
| `principle-encode-lessons-in-structure` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.42 MB · 9.6/10) | [scripts/principle-encode-lessons-in-structure.md](./scripts/principle-encode-lessons-in-structure.md) |
| `principle-guard-the-context-window` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.48 MB · 9.6/10) | [scripts/principle-guard-the-context-window.md](./scripts/principle-guard-the-context-window.md) |
| `principle-make-operations-idempotent` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.60 MB · 9.6/10) | [scripts/principle-make-operations-idempotent.md](./scripts/principle-make-operations-idempotent.md) |
| `principle-separate-before-serializing-shared-state` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.42 MB · 9.8/10) | [scripts/principle-separate-before-serializing-shared-state.md](./scripts/principle-separate-before-serializing-shared-state.md) |
| `principle-migrate-callers-then-delete-legacy-apis` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.36 MB · 9.8/10) | [scripts/principle-migrate-callers-then-delete-legacy-apis.md](./scripts/principle-migrate-callers-then-delete-legacy-apis.md) |
| `principle-outcome-oriented-execution` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.61 MB · 9.8/10) | [scripts/principle-outcome-oriented-execution.md](./scripts/principle-outcome-oriented-execution.md) |
| `principle-boundary-discipline` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.57 MB · 9.8/10) | [scripts/principle-boundary-discipline.md](./scripts/principle-boundary-discipline.md) |
| `principle-explain-the-number` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.51 MB · 9.8/10) | [scripts/principle-explain-the-number.md](./scripts/principle-explain-the-number.md) |
| `principle-test-behavior-not-implementation` | Bairro da Execução | `sim` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (4.44 MB · 9.8/10) | [scripts/principle-test-behavior-not-implementation.md](./scripts/principle-test-behavior-not-implementation.md) |

---

## Onda 7 — Caso Especial (`1`)

| Skill | Bairro | MiniMax Code | Roteiro | TTS | Render | Integrado | Status | Arquivo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `make-bot-ui` | Oficina de Código e Texto | `nao` | ✅ | ✅ | ✅ | ✅ | `[✅]` Publicado (3.94 MB · 9.7/10) | [scripts/make-bot-ui.md](./scripts/make-bot-ui.md) |

*(Observação para `make-bot-ui`: o roteiro ensina a arquitetura segura de página local + servidor com segredo protegido para acordar o bot via webhook, deixando transparente na narração e na tela que a skill exige Cursor Automations e não roda no MiniMax Code.)*

---

## Diário de Handoff / Sessões

| Data | O que foi feito | Estado após a sessão | Próximo passo recomendado |
| --- | --- | --- | --- |
| `2026-12-05` | Piloto `tdd` renderizado (`5.63 MB`, `39.47 s`, `-14.9 LUFS`), integrado na sala 3D + modal 9:16 e aprovado na Rodada 4 (`5.6 → 9.3/10`). Criados [PLAYBOOK.md](./PLAYBOOK.md), este `TRACKER.md`, ficha `tdd.md` e os **4 roteiros da Onda 1** (`poteto-mode`, `architect`, `blast-radius`, `unslop`). | `1/60` publicado · `4/60` roteiros prontos para revisão · `55/60` pendentes | Revisar Onda 1 ou continuar redigindo as Ondas 2 a 7. |
| `2026-12-05` | Escritos e auditados os **55 roteiros restantes** (Ondas 2 a 7) em paralelo via `script-writer`: média de ~116 palavras por vídeo, todos respeitando falas limpas para TTS, limitações reais `sim`/`parcial`/`nao`, storyboards 9:16 e Look-Check. | `1/60` publicado · `59/60` roteiros prontos para revisão (**60/60 roteiros concluídos**, `0` pendentes) | Revisar/ajustar os roteiros que quiser; em seguida marcar os aprovados como `[✓]` e iniciar a renderização espaçada em lote pela **Onda 1** (`poteto-mode`, `architect`, `blast-radius`, `unslop`) seguindo as Etapas 2–7 do [PLAYBOOK.md](./PLAYBOOK.md). |
| `2026-12-06` | Vídeo #1 da Onda 1 (`poteto-mode`) gerado (`37.67 s`, `4.38 MB`, `-14.9 LUFS`, `0` freeze/black), integrado em `src/data/videos.js` e validado na sala 3D da Torre do Modo + modal 9:16. | `2/60` publicados (`tdd`, `poteto-mode`) · `58/60` roteiros em revisão | Renderizar próximo da Onda 1: `architect`, depois `blast-radius` e `unslop`. |
| `2026-12-06` | Vídeo #2 da Onda 1 (`architect`) gerado (`43.70 s`, `5.27 MB`, `-14.6 LUFS`, `0` freeze/black), integrado em `src/data/videos.js` e validado na sala 3D da Ponte do Paralelismo + modal 9:16. | `3/60` publicados (`tdd`, `poteto-mode`, `architect`) · `57/60` roteiros em revisão | Renderizar próximo da Onda 1: `blast-radius`, depois `unslop`. |
| `2026-12-06` | Vídeo #3 da Onda 1 (`blast-radius`) gerado (`42.62 s`, `4.63 MB`, `-14.5 LUFS`, `0` freeze/black), integrado em `src/data/videos.js` e validado na sala 3D do Laboratório de Verificação + modal 9:16. | `4/60` publicados (`tdd`, `poteto-mode`, `architect`, `blast-radius`) · `56/60` roteiros em revisão | Renderizar próximo da Onda 1: `unslop`. |
| `2026-12-06` | Vídeo #4 da Onda 1 (`unslop`) gerado (`44.87 s`, `4.34 MB`, `-14.6 LUFS`, `0` freeze/black), integrado em `src/data/videos.js` e validado na sala 3D da Oficina de Código e Texto + modal 9:16, concluindo **100% da Onda 1**. | `5/60` publicados (`tdd`, `poteto-mode`, `architect`, `blast-radius`, `unslop`) · `55/60` roteiros em revisão | Iniciar Onda 2 (Paralelismo & Explicação Core): `swarm`, `arena`, `interrogate`... |
| `2026-12-06` | Vídeo #1 da Onda 2 (`swarm`) gerado (`42.37 s`, `4.20 MB`, `-14.6 LUFS`, `0` freeze/black), integrado em `src/data/videos.js` e validado na sala 3D da Ponte do Paralelismo + modal 9:16. | `6/60` publicados (`tdd`, `poteto-mode`, `architect`, `blast-radius`, `unslop`, `swarm`) · `54/60` roteiros em revisão | Renderizar próximo da Onda 2: `arena`, depois `interrogate`... |
| `2026-12-06` | Vídeo #2 da Onda 2 (`arena`) gerado (`41.87 s`, `4.24 MB`, `-14.6 LUFS`, `0` freeze/black), integrado em `src/data/videos.js` e revalidado na sala 3D após ajuste de auto-shrink no painel `COM QUEM CONVERSA` em `src/room.js` (aguardando R2 independente após cota 429). | `6` aprovados/commitados + `arena` (R2 pendente) | Rodar revisão independente em lote + commit ao resetar a cota. |
| `2026-12-06` | Onda 2 concluída e aprovada em lote via `/critico-otimizacao-entrega` (`8.5 → 9.8/10` em 2 rodadas com avaliador independente `research`): `arena` (4.24 MB), `interrogate` (4.47 MB), `figure-it-out` (4.38 MB), `how` (4.26 MB), `why` (4.33 MB) e `teach` (4.31 MB) — **100% da Onda 2 (7/7)** validada nas 6 salas 3D + 6 modais `9:16` + `npm run check`/`npm run build`. | `12/60` publicados (**Ondas 1 e 2 100% concluídas** · `6` commitados + `6` prontos para commit/push na `main`) · `48/60` roteiros em revisão | Commitar e enviar o lote da Onda 2 na `main`; iniciar a Onda 3. |
| `2026-12-06` | **Onda 3 100% concluída (10/10)** e aprovada em revisão independente via `/critico-otimizacao-entrega`: Sub-lote 3A Torre do Modo (`8.4 → 9.6/10`, 2 rodadas: `poteto-help`, `setup-pstack`, `automate-me`, `reflect`, `correct`, `sharpen`) + Sub-lote 3B Oficina de Código e Texto (`9.7/10`, 1 rodada: `typescript-best-practices`, `technical-writing`, `no-prose`, `no-comments`), com 20 capturas no navegador + `npm run check`/`npm run build` limpos. | `22/60` publicados (**Ondas 1, 2 e 3 100% concluídas**) · `38/60` roteiros em revisão | Iniciar Onda 4 — Verificação Avançada & Contexto (`13` skills). |
| `2026-12-06` | **Onda 4 100% concluída (13/13)** e aprovada em revisão independente via `/critico-otimizacao-entrega`: Sub-lote 4A Laboratório de Verificação (`9.5/10`, 1 rodada: 6 skills) + Sub-lote 4B Casa de Explicação e Contexto (`8.6 → 9.6/10`, 2 rodadas: 7 skills + correção `src/data/skills.js:1262` `Certain` → `certos` + polimento visual em `in-your-own-words`, `reframe`, `recall`), com 26 capturas de navegador na R1 + `npm run check`/`npm run build` limpos. | `35/60` publicados (**Ondas 1, 2, 3 e 4 100% concluídas**) · `25/60` roteiros em revisão | Iniciar Onda 5 — Praça dos Princípios (`12` skills). |
| `2026-12-07` | **Onda 5 — Praça dos Princípios (`12/12`) concluída** e aprovada em revisão independente via `/critico-otimizacao-entrega`: Sub-lote 5A (`8.2 → 9.6/10`, 2 rodadas: 6 skills + auto-shrink de títulos em `src/room.js:232-239` + polimento em `foundational-thinking` e `model-the-domain`) + Sub-lote 5B (`8.7 → 9.6/10`, 2 rodadas: 6 skills + correção `IMPORT QUEBRADO` em `never-block-on-the-human` + `videos.js:323` + sincronização das 12 fichas), com validação ao vivo no navegador + `npm run check`/`npm run build` limpos. | `47/60` publicados (**Ondas 1, 2, 3, 4 e 5 100% concluídas**) · `13/60` roteiros | Iniciar Onda 6 — Bairro da Execução (`12` skills). |
| `2026-12-07` | **Onda 6 — Bairro da Execução (`12/12`) concluída** e aprovada em revisão independente via `/critico-otimizacao-entrega` na Rodada 1: Sub-lote 6A (`9.6/10`: 6 skills) + Sub-lote 6B (`9.8/10`: 6 skills), com correção em `src/room.js:141-175` (auto-shrink/wrap nas pílulas de `QUANDO USAR` re-verificado ao vivo no navegador), `src/data/skills.js:365`, sincronização das 12 fichas e `npm run check`/`npm run build` limpos. | `59/60` publicados (**Ondas 1 a 6 100% concluídas**) · `1/60` roteiro (`make-bot-ui`) | Executar Onda 7 — Caso Especial (`make-bot-ui`) e fechar `60/60`. |
| `2026-12-07` | **Onda 7 — Caso Especial (`make-bot-ui`) concluída** (`40.93 s`, `3.94 MB`, `-14.4 LUFS`, `fb=0`, `540×960`) e aprovada em revisão independente via `/critico-otimizacao-entrega` na Rodada 1 (`9.7/10`), validada no navegador (`Oficina de Código e Texto · Não funciona aqui`, aviso vermelho `POR QUE NÃO FUNCIONA AQUI` + modal `9:16` + selo `NÃO RODA NO MCODE ✖`) e com `npm run check`/`npm run build` limpos — encerrando **100% das 60 skills**. | `60/60` publicados (**Todas as 60 skills / Ondas 1–7 100% concluídas**) | Projeto 100% concluído e publicado na `main`. |
| `2026-12-07` | **Auditoria global `60/60` (Rodada 1 independente + Rodada 2 corrigida):** Rodada 1 (`7.2/10`, avaliador independente `13649b15`) apontou 25 fichas zeradas em `docs/videos/scripts/`, 5 MP4s `> 45 s` e 4 MP4s em `yuvj420p`. Todas as 25 fichas foram restauradas e resincronizadas, os 4 MP4s iniciais (`tdd`, `poteto-mode`, `architect`, `blast-radius`) recodificados para `yuv420p(tv)` e os 5 MP4s acima de `45 s` (`create-formal-verification-skill`, `maintain-formal-verification-skill`, `benchmark-checklist`, `principle-fix-root-causes`, `principle-explain-the-number`) ajustados para `44.39–44.53 s` (`-14.0/-14.1 LUFS`, `fb=0`). Na Rodada 2 (`a56ce549`, `9.0/10`), ficou pendente apenas a auditoria direta de áudio dos 5 MP4s retimed + 4 itens menores. | `60/60` publicados (**100% em `yuv420p`, `<= 45 s`, fichas íntegras**) | Fechar pendências de áudio, paridade e itens menores e obter aprovação R3. |
| `2026-12-07` | **Fechamento de pendências e aprovação final independente (Rodada 3 — `9.8/10`, `0` Críticos, `0` Relevantes, `0` Menores, avaliador independente `a1b966de`):** auditados diretamente os 5 áudios `.mp3` extraídos dos MP4s retimed (íntegros, sem cortes/distorção), validada paridade `SKILLS` ↔ `VIDEOS` 1:1 (`60/60`), corrigidos `aria-hidden-focus` nas sentinelas de `index.html`, `#skills-close` → `closeList` em `src/presentation.js`, restauração de `ARCH.principio` (obelisco) em `src/place.js` + `src/README.md`, `PLAYBOOK.md` e `.gitignore` limpo. Validado no navegador (`principle-fix-root-causes` sala 3D + modal 9:16, `0` erros) + `npm run check` (`0` falhas/warnings) + `npm run build` limpos. | `60/60` publicados e **APROVADOS (`9.8/10`)** na `main` | Entrega global `60/60` 100% encerrada. |
