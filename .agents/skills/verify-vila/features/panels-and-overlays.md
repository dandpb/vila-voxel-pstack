# Panels and overlays

## Sub-features

- Exclusive open state owned by `src/overlay-controller.js`.
- Synchronized `aria-expanded` attributes on `#skills-toggle`, `#map-toggle`, `#help-toggle`, `#graph-toggle`, and `#decision-toggle`.
- `Escape` closes the active overlay without changing the underlying exploration mode.

## How to get to it (user POV)

1. Click **Skills**, **Mapa**, **Controles**, **Interações**, or **Decision** in the top bar.
2. Opening a second panel automatically closes the previous panel.
3. Press `Escape` to dismiss the open panel.

## Driving it with CDP (scripts/verify-app.mjs)

- Clicks `#skills-toggle` and waits for `!#skills-panel.hidden`.
- Clicks `#map-toggle` and verifies `#map-panel` is visible, `#skills-panel` is hidden, `#skills-toggle[aria-expanded="false"]`, and `#map-toggle[aria-expanded="true"]`.
- Clicks `#help-toggle` and verifies `#map-panel` closes.
- Presses `Escape` over `#decision-panel` and `#graph` and asserts both become hidden.

## Gotchas

- `#video-modal` intentionally sits outside the non-modal overlay registry so it can open on top of a skill card or room and capture `Escape` first.
