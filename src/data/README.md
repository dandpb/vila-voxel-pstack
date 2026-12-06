# src/data

## Overview

Static catalog, usage-example, and skill-video data layer for the 60-skill ecosystem visualized in the Voxel Place Explorer. Provides the skill dictionary, 7 neighborhood/block groupings, 45 directed inter-skill edges, 22 playbooks, summary counters, merged per-skill usage examples loaded from `./exemplos/{a,b,c,d}.json`, and per-skill short video metadata (`videos.js`).

## Interface

- `[exemplos.js:EXEMPLOS]` — Exported object merging static JSON imports `./exemplos/a.json`, `./exemplos/b.json`, `./exemplos/c.json`, and `./exemplos/d.json` via `{...a, ...b, ...c, ...d}`.
- `[exemplos.js:exemplosDe]` — Exported function `exemplosDe(id)` returning `EXEMPLOS[id]?.exemplos || []`.
- `[exemplos.js:TOTAL_EXEMPLOS]` — Exported number summing `skill.exemplos?.length || 0` across `Object.values(EXEMPLOS)` at module load.
- `[skills.js:SKILLS]` — Exported dictionary of 60 skill entries keyed by skill ID string (`{ id, pt, grupo, cluster, funciona, motivo, cursor_only, chama, chamado_por, gatilho }`).
- `[skills.js:BLOCOS]` — Exported array of 7 neighborhood block objects (`{ id, nome, icone, cor, resumo, skills }`) covering `principios` (12), `execucao` (12), `modo` (7), `verificacao` (8), `oficina` (6), `paralelismo` (5), and `explicacao` (10).
- `[skills.js:ARESTAS]` — Exported array of 45 directed edge objects (`{ de, para, tipo, nota }`) with `tipo` in `'invoca' | 'alimenta' | 'substitui' | 'exige'`.
- `[skills.js:PLAYBOOKS]` — Exported array of 22 playbook objects (`{ id, nome, pt }`).
- `[skills.js:RESUMO]` — Exported summary object `{ total: 60, sim: 37, parcial: 22, nao: 1, blocos: 7, arestas: 45 }`.
- `[videos.js:VIDEOS]` — Exported dictionary keyed by skill ID mapping to `{ src: string, poster?: string, title: string, note: string, aspect: '9/16' | '16/9' }` (currently registers `tdd`, `poteto-mode`, `architect`, `blast-radius`, `unslop`, `swarm`, `arena`, `interrogate`, `figure-it-out`, `how`, `why`, `teach`, `poteto-help`, `setup-pstack`, `automate-me`, `reflect`, `correct`, `sharpen`, `typescript-best-practices`, `technical-writing`, `no-prose`, `no-comments`, `create-verification-skill`, `maintain-verification-skill`, `create-formal-verification-skill`, `maintain-formal-verification-skill`, `statechart`, `benchmark-checklist`, `bro`, `in-your-own-words`, `reframe`, `ketchup`, `ketchup-video`, `recall`, and `show-me-your-work` pointing to `./videos/<id>.mp4` and `./videos/<id>-poster.jpg`).
- `[videos.js:videoDe]` — Exported function `videoDe(id)` returning `VIDEOS[id] || null`.

## Invariants

- `[exemplos.js:EXEMPLOS]` — Spread order is `a -> b -> c -> d`, so later JSON files override earlier keys on collision.
- `[exemplos.js:exemplosDe]` — Always returns an array, defaulting to `[]` when `id` is absent or `EXEMPLOS[id].exemplos` is falsy.
- `[exemplos.js:TOTAL_EXEMPLOS]` — Equals the sum of `skill.exemplos?.length || 0` over `Object.values(EXEMPLOS)` at evaluation time.
- `[skills.js:SKILLS]` — Contains exactly 60 entries whose `id` field matches its dictionary key, with `grupo` in `{'principio', 'modo', 'meta', 'automacao', 'explicacao', 'verificacao', 'design', 'codigo', 'revisao', 'playbook', 'contexto'}`, `cluster` in `{'principios', 'execucao', 'modo', 'verificacao', 'oficina', 'paralelismo', 'explicacao'}`, and `funciona` in `{'sim', 'parcial', 'nao'}` (37 `sim`, 22 `parcial`, 1 `nao` for `'make-bot-ui'`).
- `[skills.js:SKILLS]` — All 37 `funciona: 'sim'` entries have `motivo === ''` and `cursor_only.length === 0`; all 23 `parcial`/`nao` entries have a non-empty `motivo` string; every entry has a non-empty `gatilho` array; all IDs in `chama` and `chamado_por` reference valid keys in `SKILLS`.
- `[skills.js:BLOCOS]` — All 7 block IDs and all 60 skill IDs partitioned across `BLOCOS[].skills` are unique; every `cor` value is a 7-character hex string (`#rrggbb`).
- `[skills.js:ARESTAS]` — Every `de` and `para` endpoint references a skill ID present in `BLOCOS[].skills`, and every `tipo` belongs to `{'invoca', 'alimenta', 'substitui', 'exige'}`.
- `[skills.js:PLAYBOOKS]` — All 22 entries have unique `id` strings and the exact 3-field shape `{ id, nome, pt }`.
- `[skills.js:RESUMO]` — Hardcoded counters match the static collections: `RESUMO.blocos` (7) `=== BLOCOS.length`, `RESUMO.arestas` (45) `=== ARESTAS.length`, and `RESUMO.total` (60) `=== RESUMO.sim` (37) + `RESUMO.parcial` (22) + `RESUMO.nao` (1) `===` total skill IDs across `BLOCOS[].skills`.
- `[videos.js:VIDEOS]` — Every key in `VIDEOS` must reference a valid key in `SKILLS`, and `[videos.js:videoDe]` always returns `VIDEOS[id]` or `null` when absent.

## Side Effects

- None.

## Verification

- Run: `npm run check`
- Run: `npm run build`
