# src/data

## Overview

Static catalog, usage-example, and skill-video data layer for the 60-skill ecosystem visualized in the Voxel Place Explorer. Provides the skill dictionary, 7 neighborhood/block groupings, 45 directed inter-skill edges, 22 playbooks, summary counters, merged per-skill usage examples loaded from `./exemplos/{a,b,c,d}.json`, and per-skill short video metadata (`videos.js`).

## Interface

- `[exemplos.js:EXEMPLOS]` — Exported object merging static JSON imports (`with { type: 'json' }`) `./exemplos/a.json`, `./exemplos/b.json`, `./exemplos/c.json`, and `./exemplos/d.json` via `{...a, ...b, ...c, ...d}`.
- `[exemplos.js:exemplosDe]` — Exported function `exemplosDe(id)` returning `EXEMPLOS[id]?.exemplos || []`.
- `[exemplos.js:TOTAL_EXEMPLOS]` — Exported number summing `skill.exemplos?.length || 0` across `Object.values(EXEMPLOS)` at module evaluation (`120`).
- `[skills.js:SKILLS]` — Exported dictionary of 60 skill entries keyed by skill ID string (`{ id, pt, grupo, cluster, funciona, motivo, cursor_only, chama, chamado_por, gatilho }`).
- `[skills.js:BLOCOS]` — Exported array of 7 neighborhood block objects (`{ id, nome, icone, cor, resumo, skills }`): `principios` (12, `#e0a33e`), `execucao` (12, `#5b9bd5`), `modo` (7, `#6fbf73`), `verificacao` (8, `#c96f9b`), `oficina` (6, `#8f7bd9`), `paralelismo` (5, `#e8825a`), and `explicacao` (10, `#4fb3bf`).
- `[skills.js:ARESTAS]` — Exported array of 45 directed edge objects (`{ de, para, tipo, nota }`) with `tipo` in `'invoca' | 'alimenta' | 'substitui' | 'exige'`.
- `[skills.js:PLAYBOOKS]` — Exported array of 22 playbook objects (`{ id, nome, pt }`): `investigation`, `bug-fix`, `perf-issue`, `hillclimb`, `runtime-forensics`, `trace-forensics`, `feature`, `refactoring`, `prototype`, `visual-parity`, `authoring-a-skill`, `eval`, `autonomous-run`, `autopilot-full`, `autopilot-stack`, `babysit`, `multi-phase-plan`, `opening-a-pr`, `pause-safely`, `session-pickup`, `shipping`, and `worktree-cleanup`.
- `[skills.js:RESUMO]` — Exported summary object `{ total: 60, sim: 37, parcial: 22, nao: 1, blocos: 7, arestas: 45 }` (omits a `playbooks` count).
- `[videos.js:VIDEOS]` — Exported dictionary of 60 entries keyed by skill ID (`{ src, poster, title, note, aspect }`).
- `[videos.js:videoDe]` — Exported function `videoDe(id)` returning `VIDEOS[id] || null`.
- `[videos.js:DECISION_VIDEO]` — Exported 9:16 explainer video metadata (`./videos/gemini-decision.mp4`, `./videos/gemini-decision-poster.jpg`).
- `[videos.js:TRACETOON_VIDEO]` — Exported 16:9 motion comic metadata (`./videos/tracetoon-entregas.mp4`, `./videos/tracetoon-entregas-poster.jpg`) with `comics` containing 3 `{ src, title, genre }` entries under `./comics/` (`ep1-relate-noir.png`, `ep2-decision-space.png`, `ep3-studio-devhumor.png`).

## Invariants

- `[exemplos.js:EXEMPLOS]` — Spread order is `a -> b -> c -> d`, so later JSON files override earlier keys on collision; imports use ES import attributes (`with { type: 'json' }`).
- `[exemplos.js:exemplosDe]` — Defaults to `[]` when `id` is absent or `EXEMPLOS[id].exemplos` is falsy (plain property lookup without `Array.isArray` or `Object.hasOwn`).
- `[exemplos.js:TOTAL_EXEMPLOS]` — Computed once at module evaluation time.
- `[skills.js:SKILLS]` — Contains 60 unique entries where every dictionary key equals `entry.id`, with `grupo` in `{'principio' (24), 'explicacao' (7), 'verificacao' (5), 'codigo' (5), 'revisao' (4), 'contexto' (4), 'playbook' (3), 'modo' (2), 'meta' (2), 'automacao' (2), 'design' (2)}`, `cluster` matching `BLOCOS[].id`, and `funciona` in `{'sim' (37), 'parcial' (22), 'nao' (1: 'make-bot-ui')}`.
- `[skills.js:SKILLS.motivo]` / `[skills.js:SKILLS.cursor_only]` / `[skills.js:SKILLS.gatilho]` — All 37 `funciona: 'sim'` entries have `motivo === ''` and `cursor_only: []`; all 23 non-`'sim'` entries have non-empty `motivo` (18 with non-empty `cursor_only` totaling 54 items; 5 `'parcial'` entries intentionally have `cursor_only: []` because gaps are external toolchains/CLIs: `create-formal-verification-skill`, `maintain-formal-verification-skill`, `statechart`, `benchmark-checklist`, `ketchup-video`); every entry has 2 or 3 non-empty strings in `gatilho`.
- `[skills.js:BLOCOS]` — `BLOCOS[].skills` partitions all 60 `SKILLS` keys exactly (`12+12+7+8+6+5+10`), and every member's `SKILLS[id].cluster === bloco.id`.
- `[skills.js:ARESTAS]` — All 45 edges have `tipo` in `{'invoca' (26), 'exige' (15), 'alimenta' (3), 'substitui' (1: 'architect' -> 'arena')}`, valid endpoints with `de !== para`, no duplicate `(de, para)` pairs, and represent a subset of `SKILLS[de].chama` mirrored in `SKILLS[para].chamado_por`.
- `[skills.js:SKILLS.chama]` / `[skills.js:SKILLS.chamado_por]` — Symmetric across all 60 skills (enforced by `test/data-contract.test.mjs`). `poteto-help` is the only entry with `chamado_por: []`.
- `[skills.js:RESUMO]` — Hardcoded counters match `SKILLS`, `BLOCOS`, and `ARESTAS` (`60 = 37 + 22 + 1`, `blocos = 7`, `arestas = 45`).
- `[videos.js:VIDEOS]` / `[videos.js:videoDe]` — All 60 literal entries define all 5 fields (`src: './videos/<id>.mp4'`, `poster: './videos/<id>-poster.jpg'`, `title`, `note`, `aspect: '9/16'`). `videos.js` has no imports, so bidirectional key alignment (`VIDEOS` keys === `SKILLS` keys) is enforced externally by `test/data-contract.test.mjs`; `videoDe` uses plain property lookup without `Object.hasOwn`.
- `[videos.js:DECISION_VIDEO]` / `[videos.js:TRACETOON_VIDEO]` — `DECISION_VIDEO` uses `aspect: '9/16'`; `TRACETOON_VIDEO` uses `aspect: '16/9'` and 3 `./comics/` entries.

## Side Effects

- None.

## Verification

- Run: `npm test`
- Run: `npm run check`
- Run: `npm run build`
