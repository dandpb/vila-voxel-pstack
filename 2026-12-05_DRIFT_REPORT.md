## README.md

Updated on 2026-12-18 to cover Relate WASM, Oráculo Gemini Decision, Tracetoon video/comics viewer, `test/` (20 tests across 8 files), `npm run verify` (`scripts/verify-app.mjs` + `.agents/skills/verify-vila/`), shared overlay controller, shared Decision schema/error parser, loopback-restricted proxy, and `manualChunks` build output. Confirmed `colab-nca-lab/` exists outside this repository at `e:\Development\colab-nca-lab`.

## src/data/README.md

Updated on 2026-12-18 to document `DECISION_VIDEO`, `TRACETOON_VIDEO` (with `comics`), and `with { type: 'json' }` imports in `exemplos.js`.

## scripts/README.md

Updated on 2026-12-18 to document `gemini-decisions-plugin.mjs` (shared schema and `parseApiError`, cached `loadEnv`, loopback + same-origin checks on both routes, query-string pathname matching, validate before `503`) and `verify-app.mjs` (`npm run verify`).

## src/README.md

Updated on 2026-12-18 to reflect the modular split of `presentation.js` (`dom.js`, `overlay-controller.js`, `video-modal.js`, `labels.js`, `skill-card.js`, `skills-list.js`, `graph-view.js`), `src/decision/*.js`, `decision-schema.js`, `decision-lab.js` timeout handling, `relate-helpers.js`, `relate-lab.js` (`ALL_REL_TYPES_PATTERN` and explicit fallback metadata), `updateTour(dt)` clamp, formatted `src/style.css`, and dynamic `@google/genai` loading. Removed stale references to deleted `main.js:setPanel` and `presentation.js:openCard`/`openVideo`/`buildGraph`.
