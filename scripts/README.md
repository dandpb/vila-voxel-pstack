# scripts

## Overview

Standalone Node.js ESM and browser-context utility scripts supporting scene contract validation, skill cluster regeneration, guided-tour video capture, and WebM duration metadata patching.

## Interface

- `[check-place.mjs:top-level]` — Standalone Node ESM validation script (no exports, no CLI args, no env vars) invoked by `npm run check`. Calls `createPlace`, `validatePlace`, `createNavigation`, and `walkFov`; prints a deduplicated JSON report (`{place, failures, warnings}` on early exit or `{place, batches, instances, points, cameraSamples, failures, warnings}` with `[...new Set(failures)]` on full run) to stdout; exits with code `1` if failures exist, else `0`.
- `[check-place.mjs:inFrame]` — Internal helper `inFrame(poi, site, aspect)` projecting building `kitBoxes` through a `PerspectiveCamera` configured with `walkFov(aspect)`.
- `[fix-webm.mjs:process.argv[2]]` — Standalone Node ESM CLI script taking one positional `.webm` file path argument to patch EBML duration metadata in place (no exports, no env vars); exits `1` on missing arg or missing Info/Cluster/video block, throws `Error` on invalid EBML ID/VINT or oversized VINT, and exits `0` on success.
- `[fix-webm.mjs:readId]` / `[fix-webm.mjs:readVint]` / `[fix-webm.mjs:encodeSize]` / `[fix-webm.mjs:findPattern]` / `[fix-webm.mjs:idBytes]` — Internal EBML binary parsing and encoding helpers.
- `[record-tour.js:async()]` — Browser-context anonymous async arrow function (no exports, no CLI args, no env vars) synchronizing with `window.__VOXEL_EXPLORER__.state` (`loaded`, `mode`, `tourTime`), returning `{started: false, mode, t}` if tour fails to start at `t <= 0.6`, or `{started: true, mime, tourTime}` once `MediaRecorder` starts.
- `[record-tour.js:window.__rec]` / `[record-tour.js:window.__recFrames]` — Browser globals populated with `{done: true, size, b64, frames, seconds}` on recording completion and the running animation frame count.
- `[regroup.mjs:top-level]` — Standalone Node ESM data-regeneration script (no exports, no CLI args, no env vars) reading `SKILLS`, `ARESTAS`, and `PLAYBOOKS` from `../src/data/skills.js`, regrouping them into hardcoded 7-cluster `BLOCKS`, rewriting each skill's `cluster` field in `SKILLS` to its assigned `block.id`, overwriting `../src/data/skills.js`, and exiting `1` on partition errors.
- `[relate-graph.mjs:top-level]` — Standalone Node ESM CLI script invoked by `npm run graph`. Exports `git log --no-merges` and working-tree file/folder metadata (mirroring Relate's `fs-to-graph` + `git-to-graph` schema: `Person`, `Commit`, `File`, `Folder`, `AUTHORED`, `TOUCHED`, `CO_CHANGED`, `CONTAINS`) into CSVs, builds a store via `relate import` (works cross-platform on Windows where the signed Relate extension channel is unavailable), and runs 5 read-only Cypher queries (`hotspots`, `co_changed`, `biggest_commits`, `dir_churn`, `untracked_on_disk`). Supports `--json`, `--min-cochange N`, `--max-changeset N`, `--limit N`, `--keep-db DIR`, and `RELATE_BIN`.

## Invariants

- `[check-place.mjs:validatePlace]` — `validatePlace(place)` must return zero failures before geometry, navigation, framing, and tour checks proceed.
- `[check-place.mjs:material.vertexColors]` — Any mesh material with `vertexColors === true` must have a geometry `'color'` attribute; `[check-place.mjs:material.color]` requires finite RGB channels.
- `[check-place.mjs:mesh.isInstancedMesh]` — Instanced meshes must have an `instanceColor` buffer with `count >= mesh.count` and all entries finite and `>= 0`; `[check-place.mjs:matrix.determinant]` requires every mesh and instance world transform matrix to have finite elements and determinant `> 0`.
- `[check-place.mjs:nav.valid]` — `place.spawn` and every entry in `place.pois` must satisfy `nav.valid(p.x, p.z)`.
- `[check-place.mjs:place.skillSites]` — Every POI matching a `skillSite` ID must be closest in 2D Euclidean distance to its own `skillSite` (distance `> 9` m emits a warning).
- `[check-place.mjs:inFrame]` — Every `skillSite` POI must have at least one non-water instanced `BoxGeometry` with `voxelRole` in `{'structure', 'detail', 'glow'}` within `|dx| <= 4` and `|dz| <= 4`, with all 8 world-space AABB corners projecting inside NDC (`|x| < 1`, `|y| < 1`, `z < 1`) at aspect ratios `16/9`, `4/3`, and `9/19.5` using `walkFov(aspect)` and `eyeHeight` (`place.navigation?.eyeHeight ?? 1.72`).
- `[check-place.mjs:place.tour]` / `[check-place.mjs:cameraSamples]` — Tour keys must have length `>= 2`, strictly increasing finite timestamps from `0` to `duration`, finite `position`/`target`, and no smoothstep camera sample (up to `Math.min(3000, Math.ceil(duration / 0.2)) + 1`) inside any non-water `BoxGeometry` solid; `[check-place.mjs:end]` warns if final tour position is `> 0.2` m horizontally or `> 0.3` m vertically from spawn eye position.
- `[fix-webm.mjs:readId]` / `[fix-webm.mjs:readVint]` / `[fix-webm.mjs:encodeSize]` — EBML IDs must have one of the top 4 bits set (`0x80`/`0x40`/`0x20`/`0x10`), VINTs must be 1–8 bytes, and encoded sizes must satisfy `n <= 2^(7*len) - 2`.
- `[fix-webm.mjs:ID_INFO]` / `[fix-webm.mjs:ID_CLUSTER]` / `[fix-webm.mjs:durationUnits]` — File must contain an `Info` element (`0x1549a966`, size in `[8, 4096]`, containing `TimecodeScale` `0x2ad7b1`) and at least one `Cluster` (`0x1f43b675`) with a video block (`0xa3` or `0xa0`/`0xa1`) in the last 3 clusters yielding `maxTime > 0`; written `Duration` (`0x4489`, 8-byte IEEE-754 BE double) equals `(maxTime + 1000/30) * 1e6 / timecodeScale`.
- `[record-tour.js:st0]` / `[record-tour.js:loop]` — Requires `window.__VOXEL_EXPLORER__.state.loaded === true`, `state.mode === 'tour'`, and `state.tourTime <= 0.6` after clicking `button[data-mode="tour"]`; captures at 1280x720 / 30 fps (`video/webm;codecs=vp9`, 2.4 Mbps, 1000 ms chunks) until `state` disappears, `state.mode !== 'tour'`, or elapsed time `> 150000` ms.
- `[regroup.mjs:missing]` — Hardcoded `BLOCKS` skill lists must form an exact 1-to-1 partition of `Object.keys(SKILLS)` (`missing.length === 0`, `dupes.length === 0`, `unknown.length === 0`) before overwriting `../src/data/skills.js`.
- `[relate-graph.mjs:parseArgs]` — `--min-cochange` must be an integer `>= 1` (default `2`), `--max-changeset` in `1..1000` (default `50`), and `--limit` in `1..200` (default `10`). Skips `.git`, `node_modules`, and `dist` during filesystem walk; commits touching more than `--max-changeset` files remain as `Commit`/`TOUCHED` nodes but contribute no `CO_CHANGED` pairs.

## Side Effects

- `[check-place.mjs:place.update]` — Mutates in-memory Three.js scene matrices via `place.update?.(0, 0)` and `place.group.updateMatrixWorld(true)`, writes JSON to stdout via `console.log`, and exits with code `1` on failure via `process.exit(1)` or `process.exitCode = 1`.
- `[fix-webm.mjs:writeFileSync]` — Reads (`readFileSync`) and overwrites (`writeFileSync`) the target `.webm` file in place; writes status via `console.log`, SeekHead warnings via `console.warn`, and fatal errors via `console.error` + `process.exit(1)`.
- `[record-tour.js:MediaRecorder]` — Clicks `button[data-mode="tour"]`, creates an offscreen 1280x720 `<canvas>`, runs a `requestAnimationFrame` capture loop with `MediaRecorder`, and mutates `window.__rec` and `window.__recFrames`.
- `[regroup.mjs:writeFileSync]` — Overwrites `../src/data/skills.js` in UTF-8 with regenerated exports (including updated `SKILLS[id].cluster` values) and writes summary JSON to stdout (or error JSON to stderr before `process.exit(1)`).
- `[relate-graph.mjs:main]` — Creates a temporary directory under `os.tmpdir()` for CSV exports and ephemeral Relate store (removed in `finally` unless `--keep-db DIR` points outside it), executes `git` and `relate` subprocesses read-only against the repo, writes TOON or JSON output to stdout, and exits `2` when `relate` is missing on `PATH` or `1` on runtime/argument errors.

## Verification

- Run: `npm run check`
- Run: `npm run graph`
