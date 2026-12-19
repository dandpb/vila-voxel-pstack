---
name: verify-vila
description: Drive and verify Vila pstack (web 3D voxel explorer, overlay panels, Relate WASM Cypher lab, Oráculo Gemini Decision proxy/UI, and software renderer) using headless Chrome over CDP via scripts/verify-app.mjs. Use when proving UI, navigation, lazy chunk loading, Escape precedence, or proxy security changes.
---

# Verify Vila pstack

Drives the built production app (`dist/`) through Vite preview and headless Chrome CDP without external npm test dependencies.

## Launch

1. Build the production bundle once: `npm run build`
2. Run the automated verification harness: `npm run verify`

`scripts/verify-app.mjs` picks a free loopback port on `127.0.0.1`, spawns `node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port <port> --strictPort`, polls `GET /api/gemini-decisions/status` until `200`, launches Chrome (or Edge, or `CHROME_PATH`) in headless mode with an isolated temp `--user-data-dir`, runs all mapped checks, captures screenshots, writes `qa/verify/report.json`, and tears down both spawned processes by PID.

Two runs can execute side by side because both the HTTP port and Chrome user-data directory are ephemeral.

## Doctor

Read-only check before diagnosing a failure:

```powershell
node -v
Test-Path dist/index.html
Test-Path "C:\Program Files\Google\Chrome\Application\chrome.exe"
```

Confirm Node is `>=20.19.0` (or `>=22.12.0`; Node 24+ provides native `WebSocket` used by `scripts/verify-app.mjs`), `dist/index.html` exists, and Chrome or Edge is present (otherwise set `CHROME_PATH`).

## Drive

`scripts/verify-app.mjs` uses stable DOM handles from `index.html`:

- Mode buttons: `button[data-mode="tour"]`, `button[data-mode="orbit"]`, `button[data-mode="walk"]`
- Topbar toggles: `#skills-toggle`, `#graph-toggle`, `#decision-toggle`, `#map-toggle`, `#help-toggle`
- Panels: `#skills-panel`, `#card-panel`, `#graph`, `#decision-panel`, `#map-panel`, `#help-panel`, `#video-modal`
- Relate lab: `#relate-toggle`, `#relate-status`, `#relate-search`, `#relate-search-btn`, `#relate-output`
- Room and video controls: `#skills-list .skill-row`, `#card-panel button` (`Entrar na casa`), `#room-video`
- Global read-only state hook: `window.__VOXEL_EXPLORER__.state` (`mode`, `room`, `tourTime`, `loaded`, `renderer`)
- Proxy checks: `GET /api/gemini-decisions/status`, `POST /api/gemini-decisions` with foreign `Origin` (`403`), malformed `POST /api/gemini-decisions?probe=1` (`400`)

Never call `POST /api/gemini-decisions` with a valid payload during automated verification because `.env` may contain a live `GEMINI_API_KEY`.

## Evidence

Artifacts persist in `qa/verify/` (gitignored):

- `qa/verify/report.json` — full check results, initial asset list, console errors, page exceptions, and failed local requests.
- `qa/verify/tour.png` — initial WebGL tour frame.
- `qa/verify/decision.png` — Oráculo Decision panel after lazy load (without `genai-sdk-*.js`).
- `qa/verify/room.png` — interior skill room (`tdd`) before opening the video modal.
- `qa/verify/software.png` — `?render=software` fallback render.

Proof standards: assert real DOM state, `aria-expanded`, `window.__VOXEL_EXPLORER__.state`, HTTP status codes, and loaded network asset lists. Inspect captured screenshots directly after visual or layout edits.

## Cleanup

`scripts/verify-app.mjs` closes the CDP WebSocket, kills only the exact Chrome and Vite preview child processes it spawned, and deletes its temporary `--user-data-dir` inside `finally`. Evidence under `qa/verify/` survives teardown. Never kill processes by image name.

## Helpers

- `scripts/verify-app.mjs` — invoked via `npm run verify`. Exits `0` when all checks pass and `1` with JSON diagnostics on failure.
- `scripts/check-place.mjs` — invoked via `npm run check`. Validates the 3D scene contract, colliders, tour camera samples, and multi-aspect framing without a browser.
- `test/*.test.mjs` — invoked via `npm test`. Runs pure contract tests via `node --test`.
