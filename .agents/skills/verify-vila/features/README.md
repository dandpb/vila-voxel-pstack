# Vila pstack feature map

User-facing feature journeys verified by `.agents/skills/verify-vila/SKILL.md` and `scripts/verify-app.mjs`:

- [village-exploration.md](./village-exploration.md) — Tour mode timing clamp, Orbit and Walk mode switching, skill room entry, `Escape` precedence, and software renderer fallback.
- [panels-and-overlays.md](./panels-and-overlays.md) — Mutual exclusion and `aria-expanded` sync across `skills`, `map`, `help`, `graph`, `card`, and `decision`.
- [relate-cypher-lab.md](./relate-cypher-lab.md) — Lazy `@relate/relate-wasm` boot, zero eager WASM download, and explicit literal search fallback.
- [decision-oracle.md](./decision-oracle.md) — Lazy `decision-*.js` UI load, deferred `genai-sdk-*.js` loading, and loopback/same-origin proxy guards.
