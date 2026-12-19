# Village exploration and rooms

## Sub-features

- Guided tour mode with clamped frame delta (`updateTour(dt)`).
- Orbit diorama and Walk first-person mode switches.
- Interior skill room entry (`tdd`) with video modal playback.
- `Escape` precedence (`#video-modal` closes first, then exits room).
- Software renderer fallback via `?render=software`.

## How to get to it (user POV)

1. Open `/` and watch the guided tour start automatically.
2. Click **Diorama** or **Caminhar** in the bottom mode bar.
3. Open **Skills**, pick **tdd**, and click **Entrar na casa**.
4. Click **Vídeo da skill**, press `Escape` to close the modal, then press `Escape` again to exit the room.
5. Open `/?render=software` to use the Canvas 2D fallback renderer.

## Driving it with CDP (scripts/verify-app.mjs)

- Waits for `window.__VOXEL_EXPLORER__?.state?.loaded === true`.
- Injects a single `200000` ms `requestAnimationFrame` timestamp jump and asserts `state.mode === 'tour'` and `tourDelta <= 0.25`.
- Clicks `button[data-mode="orbit"]` and `button[data-mode="walk"]` and verifies `state.mode`.
- Enters `tdd` room through `#skills-toggle`, `#skills-list .skill-row`, and `#card-panel button` (`Entrar na casa`), opens `#room-video`, sends `Escape` twice, and verifies modal closes before leaving the room.
- Navigates to `/?render=software` and asserts `state.renderer === 'software'` with zero console or page errors.

## Gotchas

- Headless Chrome needs `--use-gl=angle --use-angle=swiftshader-webgl --enable-unsafe-swiftshader` for WebGL2.
- The `tour` stall injection tests the real `frame(now)` callback; it requires running after `loaded === true` and before the tour completes naturally.
