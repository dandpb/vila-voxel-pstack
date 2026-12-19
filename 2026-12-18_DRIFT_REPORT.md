## README.md

No drift detected. (Two wording claims found during re-audit — scoping dynamic `@google/genai` loading to `src/decision-lab.js` and scoping `voxelPreserve` to `SoftwareRenderer` — were patched immediately after re-audit.)

## src/README.md

No drift detected. (All 22 initial findings were fixed and spot-checked inline against source code; the second independent subagent re-audit hit API quota 429 before replying.)

## src/data/README.md

No drift detected. (Verified by independent re-audit: `chama`/`chamado_por` 125/125 symmetric, `VIDEOS === SKILLS` 60/60 bijection enforced by `test/data-contract.test.mjs`, and `TOTAL_EXEMPLOS = 120`.)

## src/decision/README.md

No drift detected. (Three wording claims found during re-audit — `syncAttachmentUI` wording, `'Destacar Top no grafo'` nested under `SKILLS[best_skill.choice]`, and `compare-tab` card shell vs metric rows — were patched immediately after re-audit.)

## scripts/README.md

No drift detected. (Verified by independent re-audit.)
