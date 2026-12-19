# Oráculo Gemini Decision

## Sub-features

- Lazy loading of `decision-*.js` only when the **Decision** panel opens.
- Deferred loading of `genai-sdk-*.js` only when a BYOK key is saved and invoked.
- Loopback restriction (`127.0.0.1`, `::1`, `::ffff:127.0.0.1`) and same-origin checks on `/api/gemini-decisions` and `/api/gemini-decisions/status`.
- Shared schema validation (`src/decision-schema.js`) returning `400 invalid_argument` before API key lookup.

## How to get to it (user POV)

1. Click **Decision** in the top bar (or **Decision 2** inside **Interações**).
2. Review connection status (`#decision-conn-status`), tabs (`router`, `principles`, `compare`, `playground`), and presets.
3. Close with **×** or `Escape`.

## Driving it with CDP (scripts/verify-app.mjs)

- Verifies `GET /api/gemini-decisions/status` returns `200` on loopback with boolean `available`.
- Verifies `POST /api/gemini-decisions` with `Origin: https://evil.example` returns `403`.
- Verifies `POST /api/gemini-decisions?probe=1` with a single-option `choice` question returns `400`.
- Clicks `#decision-toggle`, waits for `#decision-router-presets` to populate, asserts a `decision-*.js` chunk loaded, and asserts `genai-sdk-*.js` was NOT fetched.

## Gotchas

- Do not submit valid `POST /api/gemini-decisions` requests in automated checks when `.env` holds a live `GEMINI_API_KEY`.
- LAN access to the proxy is blocked by default even though `npm run dev` and `npm run preview` bind `--host 0.0.0.0`; set `GEMINI_PROXY_ALLOW_LAN=1` only when intentionally sharing the proxy.
