# voxel-place-explorer Blueprint

## Vila dos agentes

Na Vila, clique em **Seguir roteiro** para passar da aula e da simulação ao teste real da DEMO-42. Cada etapa tem uma ação e um sinal para conferir. O guia inclui os comandos do Windows e o aprofundamento com Eve e OpenRAG. [Roteiro da Vila dos agentes](./docs/laboratorios-eve-openrag.md)

`eve-openrag.html` abre a edição de aprendizado de Eve, OpenRAG e da fábrica SDLC. Cada bairro contém cinco aulas ELI12. Comece pela explicação simples, avance no diagrama, compare situações e abra os detalhes técnicos. Cada aula traz dois casos de software com pistas do que conferir. O diorama e a lista de aulas dão acesso aos mesmos locais. O progresso fica no navegador.

As bancadas permitem escolher as ferramentas de um turno do Eve, recalcular a busca lexical sobre trechos fictícios e testar um CSV de amostra. O laboratório DEMO-42 reúne os conceitos em uma verificação simulada. Comece com AC-2 sem recibo, acompanhe a busca por MCP e a consulta à CLI, depois use **Registrar AC-2 aprovado e executar de novo**. Compare também o rascunho antigo, um recibo de outra revisão e a ausência de resposta da CLI. A simulação roda no navegador com dados fixos. Os botões do laboratório operam sobre esse cenário didático. Para testar o modo gráfico leve, acrescente `?render=software`.

```sh
npm ci
npm run dev
```

Abra `http://127.0.0.1:5173/eve-openrag.html` ou use **Vila dos agentes** na página inicial. `npm run build` gera as três páginas em `dist`. `npm run check` valida a vila pstack, os 48 cenários da DEMO-42 e o conteúdo interativo das aulas.

## Oficina do Foreman

Abra [Do pedido ao PR](./foreman.html) no servidor da Vila. Comece pelo CSV, peça uma correção e veja o efeito de repetir a falha até o limite. Depois compare um pedido vago com uma pergunta e uma duplicata. A bancada permite combinar os sinais de triagem. Os cinco exercícios e o diagnóstico de CI usam dados fictícios no navegador. Os links apontam para a [revisão do template](https://github.com/vercel-labs/eve-software-factory-template/tree/2e26691237c1e14fcb714fa34ab1dcc0b8de88f6) e para a documentação atual do Eve.

Para comparar a lógica de roteamento com o código original, execute na Vila `node scripts/check-foreman.mjs "caminho/para/foreman-estudo"` com uma cópia confiável dessa revisão. A verificação carrega a função `laneFor` e compara as 48 combinações dos quatro campos que ela consulta. A classificação pelo modelo e o uso de serviços externos ficam fora do teste.

## Laboratório real da DEMO-42

O modo real exige um laboratório externo já configurado. Defina a variável de ambiente `EVE_LAB_ROOT` com a pasta que contém primeiro-agente e openrag-local. Sem esse serviço, use a simulação local. Consultas reais podem consumir créditos.

Para ligar a vila ao laboratório já preparado no SDLC, abra PowerShell na pasta abaixo e suba o serviço local do Eve. A credencial OpenAI fica no `.env.local` desse agente. O OpenRAG da demonstração precisa estar disponível em `127.0.0.1:3081`.

```powershell
Set-Location (Join-Path $env:EVE_LAB_ROOT "primeiro-agente")
node scripts/vila-real-api.mjs
```

Em outro terminal, na raiz da Vila dos agentes:

```powershell
npm run build
npm run preview -- --port 4312 --strictPort
```

Abra `http://127.0.0.1:4312/eve-openrag.html#laboratorio-real`. Cada consulta do laboratório gera um turno real no Eve, com o modelo configurado nesse agente. A busca usa os documentos fictícios do OpenRAG. A checagem executa Python e a CLI local com o CSV editado e registra a evidência em uma cópia nova dentro de `.eve`. A simulação do navegador continua disponível na aba **Simulação**. [Comandos para iniciar o OpenRAG local](./docs/laboratorios-eve-openrag.md#openrag--estado-e-ingestão)

A trilha fica em `.eve/<id-da-copia>/vila-trilha.jsonl` no diretório do agente. A vila recupera os sinais e o comparativo ao recarregar a página. Se reiniciar a API local, rode `node scripts/vila-real-api.mjs --retomar <id-da-copia>` para abrir a mesma cópia.


## System Overview

Interactive 3D voxel village explorer ("Vila pstack") built with Vite (`7.3.8`) and Three.js (`0.187.0`). The application renders 60 skills organized across 7 neighborhoods and 45 directed relations in a walkable, orbitable, and guided-tour 3D village, complete with 3D-projected labels, skill inspection cards, an SVG interaction graph, a lazy-loaded Relate WASM Cypher lab (`@relate/relate-wasm`), a lazy-loaded Oráculo Gemini Decision panel (`gemini-decision-2` and `gemini-decision-1`, via local Vite proxy or dynamic BYOK `@google/genai`), interactive interior demo rooms with 9:16 skill video totems and portrait modal playback, a Tracetoon 16:9 motion comic and HQ viewer (`public/comics/`), a Canvas 2D software renderer fallback, static media under `public/`, and standalone Node/browser scripts for scene validation, proxying, verification, cluster regrouping, and tour video capture.

## Local Interface & Invariants

- `[vite.config.js:default]` — Exports `defineConfig(({ mode }) => ({ base: './', optimizeDeps: { exclude: ['@relate/relate-wasm'] }, build: { rollupOptions: { output: { manualChunks } } }, plugins: [geminiDecisionsPlugin(mode)] }))`. Relative base `'./'` keeps `dist/` portable; `optimizeDeps.exclude` prevents Vite from pre-bundling `@relate/relate-wasm`; `manualChunks` splits only `node_modules/three/` (`three-vendor`) and `node_modules/@google/genai/` (`genai-sdk`).
- `[package.json:name/version/private/type]` — Private ES module package `'voxel-place-explorer'` v1.1.0 (`"type": "module"`, `"private": true`, `engines.node: "^20.19.0 || >=22.12.0"`). Runtime dependencies: `three@0.187.0`, `@relate/relate-wasm@^1.7.0`, and `@google/genai@^3.11.1`; dev dependency: `vite@7.3.8`.
- `[package.json:scripts]` — Exposes `dev` (`vite`), `build` (`vite build`), `preview` (`vite preview`), `check` (`node scripts/check-place.mjs && node scripts/check-demo42.mjs && node scripts/check-eli12.mjs && node scripts/check-foreman.mjs`), `test` (`node --test test/*.test.mjs`), and `verify` (`node scripts/verify-app.mjs`).
- `[index.html:document]` / `[index.html:#app]` — HTML5 document (`lang="pt-BR"`, title `'Lugares em Voxel'`) loading `/src/main.js` and defining the DOM contract consumed by `src/`: `#app[data-mode="tour"]`, `canvas#world`, `#labels`, `#loader`, `#unavailable`, `header.hud.topbar` (`#skills-toggle`, `#graph-toggle`, `#decision-toggle`, `#map-toggle`, `#help-toggle`, `#fullscreen`), `#tour-title`, `#tour-caption`, `#walk-reticle`, `#location-chip`, `#toast`, `#render-note`, `#map-panel` (`canvas#minimap` `480x416`), `#help-panel`, `#skills-panel`, `#card-panel`, `#graph` (including `#relate-lab`), `#decision-panel` (`role="dialog" aria-modal="true"`, 4 tabs: `router`, `principles`, `compare`, `playground`), `#video-modal` (focus sentinels and `#video-comics`), `#room-bar`, `footer.hud.bottom-bar`, `#touch-controls`, `#paused-overlay`, and `#graphics-recovery`.
- `[index.html:initial-state]` / `[index.html:hidden-defaults]` — Mode defaults to `'tour'` (`button[data-mode="tour"][aria-pressed="true"]`), only `.decision-tab[data-tab="router"]` is `aria-selected="true"`, panel toggles start `aria-expanded="false"`, and panels, dialogs (`#decision-panel`, `#video-modal`), `#room-bar`, `#room-video`, `#enter-hint`, `#paused-overlay`, `#graphics-recovery`, `#unavailable`, `#render-note`, and `.ico-play` icons start with the `hidden` attribute (`#touch-controls`, `#tour-caption`, `#walk-reticle`, `#location-chip`, and `#toast` are controlled via CSS). `#decision-threshold` spans `0.50`–`0.95` (step `0.05`, default `0.65`), `#decision-model` defaults to `'gemini-decision-2'`, `#decision-resolution` defaults to `'low'`, `#decision-api-key` uses `type="password"`, `autocomplete="off"`, and `spellcheck="false"`, and `#tour-video` preloads `./passeio.webm` metadata.
- Local side effects: `[index.html:script[src="/src/main.js"]]` boots the client app on load, `[index.html:#tour-video]` prompts metadata preload of `./passeio.webm`, `[vite.config.js:plugins]` registers `geminiDecisionsPlugin(mode)` on dev/preview servers, and `package.json` `dev`/`preview` CLI scripts bind HTTP servers to `127.0.0.1`.

## Subdirectories & System Boundaries

- `src`: [./src/README.md](./src/README.md) — Browser runtime (bootstrap, overlay controller, modular views, lazy Relate WASM lab, pure Decision schema and client, voxel village, rooms, navigation, Canvas 2D software renderer) plus child packages [./src/data/README.md](./src/data/README.md) and [./src/decision/README.md](./src/decision/README.md).
- `scripts`: [./scripts/README.md](./scripts/README.md) — Standalone Node.js ESM scripts, Vite proxy plugin, and browser helpers (`check-place.mjs`, `fix-webm.mjs`, `gemini-decisions-plugin.mjs`, `record-tour.js`, `regroup.mjs`, `verify-app.mjs`).
- `.agents/skills/verify-vila`: [./.agents/skills/verify-vila/SKILL.md](./.agents/skills/verify-vila/SKILL.md) — Project-local verification skill and feature map documenting `npm run verify`.
- `docs/videos`: [./docs/videos/PLAYBOOK.md](./docs/videos/PLAYBOOK.md) · [./docs/videos/TRACKER.md](./docs/videos/TRACKER.md) — Production playbook, 60-skill checklist, and 61 animation scripts under `docs/videos/scripts/`.
- `test` — `node --test test/*.test.mjs` (21 tests across 8 files) covering catalog/reverse-link/media bijection integrity (`<= 12` per block, edge `tipo` literals, `22` playbooks, `EXEMPLOS` sum, `passeio.webm`, and `TRACETOON_VIDEO.comics`), shared Decision schema and `parseApiError`, input validation, fetch timeouts, MIME sanitization, external abort vs timeout, sibling abort on model comparison, Vite proxy guards, navigation collision/sliding, place validation and `walkFov`, relate query helpers, and exclusive overlay transitions (including `active = null` + `onChange` reset when switching throws).
- `docs/comics` — Source JSON scripts for the 3 Tracetoon HQ pages served from `public/comics/`.
- `public` — Static assets served from root (`passeio.webm`, 124 files in `public/videos/`, and 3 PNGs in `public/comics/`).

## Global Invariants

- **Data-to-Scene Consistency**: `src/data/` partitions 60 skills across 7 blocks (`<= 12` per block), 45 edges (`invoca`, `exige`, `alimenta`, `substitui`) whose endpoints exist in `SKILLS`, symmetric `chama`/`chamado_por` links across all 60 skills, 22 playbooks, `EXEMPLOS` (`TOTAL_EXEMPLOS = 120`), 60 skill videos matching `SKILLS` bijectively, `DECISION_VIDEO`, and `TRACETOON_VIDEO` (with 3 `comics`), all verified against `public/` by `test/data-contract.test.mjs`.
- **Single Overlay Owner**: `[src/overlay-controller.js:createOverlayController]` guarantees at most one active registered panel (`map`, `help`, `skills`, `card`, `graph`, or modal dialog `decision`), closing `prev` before invoking `open()` and resetting `active = null` (firing `onChange(null, prev)` when `prev` was closed) if `open()` throws. `#video-modal` layers above overlays (`z-index: 14`), pauses `updateTour(dt)`, captures `Escape` first, and restores focus on close.
- **Shared Decision Contract**: `[src/decision-schema.js]` enforces identical `validateDecisionPayload` (model, input, and question rules) and `parseApiError` (with `SAFETY_MESSAGES`) across both browser (`src/decision-lab.js`) and local Vite proxy (`scripts/gemini-decisions-plugin.mjs`). In the browser (`src/decision-lab.js`), `@google/genai` loads dynamically only when a BYOK key is supplied (`scripts/gemini-decisions-plugin.mjs` imports it statically server-side). The proxy restricts access to loopback clients by default (`GEMINI_PROXY_ALLOW_LAN=1` opts in LAN access) and checks `Origin` protocol and host before method checks.
- **Place & Framing Contract**: `src/place.js` must satisfy `validatePlace`, `createNavigation` walkability/spawn validity, vertex-color/instanced-matrix validity, non-colliding tour camera samples, and multi-aspect (`16/9`, `4/3`, `9/19.5`) POI framing via `walkFov`.
- **Renderer Parity**: Both WebGL2 (`setupScene` for `world.group` and `enterRoom` for `room.group`) and `SoftwareRenderer._record()` reject `material.vertexColors === true` without a geometry `'color'` attribute. `SoftwareRenderer` consumes `voxelRole` and `voxelPreserve`; `scripts/check-place.mjs` consumes `voxelRole` only.
- **DOM & Telemetry Contract**: `index.html` IDs and initial hidden/ARIA attributes stay aligned with `src/` modules and `window.__VOXEL_EXPLORER__`.

## Global Side Effects

- **Browser Runtime**: Mutates DOM/SVG/ARIA/focus trees and WebGL2/2D canvases, registers listeners and `requestAnimationFrame` loops, exposes `window.__VOXEL_EXPLORER__`, invokes fullscreen and pointer-lock APIs, stores optional BYOK key in `sessionStorage`, issues HTTP requests to `./api/gemini-decisions(/status)`, lazy-loads Relate WASM, Decision UI, and `@google/genai`, and plays `./passeio.webm` and `./videos/*.mp4`.
- **Build & CLI Tooling**: `vite build` writes `dist/`; `package.json` `dev`/`preview` bind HTTP servers to `127.0.0.1` (while `scripts/verify-app.mjs` explicitly binds `127.0.0.1`) with loopback-restricted `/api/gemini-decisions` middleware and outbound Gemini Decisions API (`v1beta`) calls; `scripts/verify-app.mjs` spawns `vite preview` and headless Chrome/Edge and writes `qa/verify/*`; `scripts/regroup.mjs` overwrites `src/data/skills.js`; `scripts/fix-webm.mjs` overwrites `.webm` files in place; `scripts/check-place.mjs` exits `1` on validation failures.

## System Verification

- Run: `npm test`
- Run: `npm run check`
- Run: `npm run build`
- Run: `npm run verify`
