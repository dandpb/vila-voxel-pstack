# Relate WASM Cypher lab

## Sub-features

- Zero eager loading of `relate_bg-*.wasm` or `relate-lab-*.js` on initial page load.
- On-demand WASM initialization and indexing of all 60 skills, 7 blocks, 22 playbooks, and 45 edges when **Relate Cypher** opens.
- Explicit fallback notice when full-text Lucene syntax fails and substring search runs instead.

## How to get to it (user POV)

1. Click **Interações** in the top bar.
2. Click **Relate Cypher** inside the interaction graph header.
3. Wait for `#relate-status` to show `Relate WASM pronto`.
4. Run a route, search, or Cypher query.

## Driving it with CDP (scripts/verify-app.mjs)

- Asserts `initialAssets` contains neither `relate_bg-` nor `relate-lab-`.
- Clicks `#graph-toggle`, then `#relate-toggle`, and waits up to 20 seconds for `#relate-status` to include `Relate WASM pronto`.
- Types `(((` into `#relate-search`, clicks `#relate-search-btn`, and asserts `#relate-output` displays the fallback notice or empty-result state rather than throwing or fabricating BM25 scores.

## Gotchas

- `relate_bg-*.wasm` is ~17.3 MB (~5.8 MB gzip) in `dist/assets/`. Keep it lazy-loaded.
- First boot under SwiftShader CPU contention can take several seconds; do not shorten the 20 second wait.
