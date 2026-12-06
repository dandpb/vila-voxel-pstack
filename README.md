# voxel-place-explorer Blueprint

## System Overview

Interactive 3D voxel village explorer ("Vila pstack") built with Vite (`7.3.1`) and Three.js (`0.187.0`). The application renders 60 skills organized across 7 neighborhoods and 45 directed relations in a walkable/orbitable/guided-tour 3D village, complete with 3D-projected labels, skill inspection cards, an SVG interaction graph, interactive interior demo rooms with optional 9:16 skill video totems and portrait modal playback, a Canvas 2D software renderer fallback, static media under `public/`, and standalone Node/browser scripts for scene validation, cluster regrouping, and tour video capture.

## Local Interface & Invariants

- `[vite.config.js:default]` — Default-exports `defineConfig({ base: './' })` so production builds use relative asset paths (`[vite.config.js:base]`).
- `[package.json:name]` / `[package.json:type]` / `[package.json:private]` — Private ES module package `'voxel-place-explorer'` v1.0.0 (`"type": "module"`, `"private": true`), requiring Node `^20.19.0 || >=22.12.0` (`[package.json:engines.node]`), pinning `three@0.187.0` and `vite@7.3.1`.
- `[package.json:scripts]` — Exposes `dev` (`vite --host 0.0.0.0`), `build` (`vite build`), `preview` (`vite preview --host 0.0.0.0`), and `check` (`node scripts/check-place.mjs`).
- `[public/]` — Static assets served from root: `public/passeio.webm` (guided village tour recording) and `public/videos/` (`<id>.mp4` and `<id>-poster.jpg` for 9:16 skill shorts: currently `tdd`, `poteto-mode`, `architect`, `blast-radius`, `unslop`, `swarm`, `arena`, `interrogate`, `figure-it-out`, `how`, `why`, `teach`, `poteto-help`, `setup-pstack`, `automate-me`, `reflect`, `correct`, `sharpen`, `typescript-best-practices`, `technical-writing`, `no-prose`, `no-comments`, `create-verification-skill`, `maintain-verification-skill`, `create-formal-verification-skill`, `maintain-formal-verification-skill`, `statechart`, `benchmark-checklist`, `bro`, `in-your-own-words`, `reframe`, `ketchup`, `ketchup-video`, `recall`, and `show-me-your-work`).
- `[index.html:script[src="/src/main.js"]]` — HTML5 document (`lang="pt-BR"`) mounting `/src/main.js` and defining the DOM contract consumed by `src/main.js` and `src/presentation.js`: `#app[data-mode="tour"]`, `#world`, `#labels`, `#loader`, `.topbar` (`#place-brand`, `#place-subtitle`, `#skills-toggle`, `#graph-toggle`, `#map-toggle`, `#help-toggle`, `#fullscreen`), `#tour-title` (`#intro-kicker`, `#intro-title`, `#intro-description`, `#enter`, `#enter-label`, `#video-open`), `#tour-caption` (`#chapter-number`, `#chapter-kicker`, `#chapter-title`), `#walk-reticle`, `#location-chip` (`#location-name`), `#toast`, `.bottom-bar` (`button[data-mode='tour'|'orbit'|'walk']`, `#tour-progress`, `#tour-pause`, `#progress-fill`, `#tour-time`, `#walk-help`, `#enter-hint`, `#lock-mouse`, `#orbit-help`), `#touch-controls` (`#joystick`, `#stick`), `#map-panel` (`canvas#minimap` fixed at `480x416`), `#help-panel` (`select#quality` `'auto' | 'high' | 'low'`, `#camera-bob` checked, `#touch-mode`), `#skills-panel`, `#card-panel`, `#graph`, `#video-modal[role="dialog"][aria-modal="true"][aria-labelledby="video-title"]` (`#video-title`, `#video-close`, `video#tour-video` preloading `./passeio.webm`, `#video-note`), `#room-bar` (`#room-prev`, `#room-title`, `#room-step`, `#room-next`, `#room-auto`, `#room-video`, `#room-exit`, `#room-hint`), and recovery/unavailable overlays.
- `[index.html:hidden]` — Secondary panels, modals, room bar (`#room-bar`, `#room-video`), and recovery overlays initialize hidden, and initial mode is `'tour'` (`main#app[data-mode="tour"]` and `button[data-mode="tour"][aria-pressed="true"]`).
- Local side effects: `[index.html:script[src="/src/main.js"]]` executes the client bundle on load, `[index.html:#tour-video]` triggers metadata preload of `./passeio.webm`, and `dev`/`preview` scripts bind Vite to `0.0.0.0`.

## Subdirectories & System Boundaries

- `src`: [./src/README.md](./src/README.md) — Browser runtime (scene bootstrap, procedural voxel village, spatial collision navigation, HUD/cards/SVG graph/video modal overlay, interior demo rooms with 9:16 video totems, Canvas 2D software renderer fallback) and nested static data package (`./src/data/README.md`).
- `scripts`: [./scripts/README.md](./scripts/README.md) — Standalone Node.js ESM and browser-context utilities for scene/framing validation (`check-place.mjs`), WebM duration patching (`fix-webm.mjs`), guided-tour recording (`record-tour.js`), and skill cluster regrouping (`regroup.mjs`).
- `docs/videos`: [./docs/videos/PLAYBOOK.md](./docs/videos/PLAYBOOK.md) · [./docs/videos/TRACKER.md](./docs/videos/TRACKER.md) — Production playbook, 60-skill checklist/roadmap, and approved/draft 9:16 animation scripts (`./docs/videos/scripts/`).

## Global Invariants

- **Data-to-Scene Consistency**: `[src/data/skills.js:SKILLS]`, `[src/data/skills.js:BLOCOS]`, `[src/data/skills.js:ARESTAS]`, `[src/data/skills.js:RESUMO]`, and `[src/data/videos.js:VIDEOS]` maintain a strict 1-to-1 partition of 60 skills across 7 blocks (`<= 12` per block per `[src/place.js:layoutBlock]`), 45 edges whose endpoints exist in `SKILLS`, and skill-keyed video metadata; `[scripts/regroup.mjs:missing]` enforces the block partition before writing `src/data/skills.js`.
- **Place & Framing Contract**: `[src/place.js:createPlace]` must satisfy `[src/place-validation.js:validatePlace]`, `[src/navigation.js:createNavigation]` walkability/spawn validity, vertex-color/instanced-matrix validity, non-colliding tour camera paths, and multi-aspect (`16/9`, `4/3`, `9/19.5`) POI framing via `[src/fov.js:walkFov]`, verified both at browser startup (`[src/main.js:setupScene]`) and headlessly via `[scripts/check-place.mjs:top-level]`.
- **Renderer Parity**: Both WebGL2 and `[src/software-renderer.js:SoftwareRenderer]` reject `material.vertexColors === true` without a geometry `'color'` attribute and preserve essential voxel roles (`structure`, `terrain`, `water`, `paving`, `glow`, or `userData.voxelPreserve === true`); because `SoftwareRenderer` renders `PlaneGeometry` with flat `material.userData?.softwareColor || material.color` without sampling `CanvasTexture`/`VideoTexture` maps, `src/room.js` supplies dark `softwareColor` values and skips `<video>` network loading in software mode while keeping the HTML5 `#video-modal` fully functional.
- **DOM & Telemetry Contract**: `[index.html:#app]` IDs and attributes must stay aligned with `[src/main.js:bindInput]`, `[src/presentation.js:createPresentation]`, and the `window.__VOXEL_EXPLORER__` hook consumed by `[scripts/record-tour.js:window.__VOXEL_EXPLORER__]`.

## Global Side Effects

- **Browser Runtime**: Mutates DOM/SVG panels and 2D/WebGL canvases, registers global listeners and `requestAnimationFrame` loops, exposes `window.__VOXEL_EXPLORER__`, invokes fullscreen/pointer-lock/navigation APIs, and preloads/plays `./passeio.webm` and `./videos/*.mp4` (in WebGL room totems and `#video-modal`).
- **Build & CLI Tooling**: `vite build` writes production bundles; `vite` / `vite preview` bind HTTP servers to `0.0.0.0`; `scripts/regroup.mjs` overwrites `src/data/skills.js`; `scripts/fix-webm.mjs` patches `.webm` files in place; `scripts/check-place.mjs` writes JSON reports to stdout and exits `1` on validation failures.

## System Verification

- Run: `npm run check`
- Run: `npm run build`
