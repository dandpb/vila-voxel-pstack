import { SKILLS } from '../data/skills.js';
import {
  DEFAULT_MODEL,
  PRINCIPLES_PRESETS,
  buildMultimodalInput,
  buildPrinciplesQuestions,
  evaluateDecision,
} from '../decision-lab.js';
import { el } from '../dom.js';
import {
  renderUsageBar,
  renderProbRow,
  renderError,
  setBusy,
  bindTextPresets,
} from './helpers.js';

export function setupPrinciplesTab({ $, actions, getModel, getApiKey, getAttachment }) {
  const presetsEl = $('decision-principles-presets');
  const inputEl = $('decision-principles-input');
  const runBtn = $('decision-principles-run');
  const outEl = $('decision-principles-out');

  bindTextPresets(presetsEl, inputEl, PRINCIPLES_PRESETS);

  async function run() {
    setBusy(runBtn, true, 'Auditar 24 princípios', 'Auditando 24 princípios…');
    outEl.replaceChildren(
      el('p', 'decision-loading', 'Avaliando 24 perguntas noul em paralelo em uma única chamada…')
    );
    try {
      const input = buildMultimodalInput({
        text: inputEl.value,
        attachment: getAttachment(),
      });
      const res = await evaluateDecision({
        model: getModel() || DEFAULT_MODEL,
        input,
        questions: buildPrinciplesQuestions(),
        apiKey: getApiKey(),
      });

      outEl.replaceChildren(renderUsageBar(res));

      const ranked = Object.entries(res.answers || {})
        .map(([id, ans]) => ({ id, noul: ans?.noul ?? 0, confidence: ans?.confidence ?? 0 }))
        .sort((a, b) => b.noul - a.noul);
      const triggered = ranked.filter((item) => item.noul >= 0.5).map((item) => item.id);

      const actionsRow = el('div', 'decision-toolbar');
      actionsRow.append(
        el(
          'span',
          'decision-meta-note',
          `${triggered.length} princípio(s) com P(sim) ≥ 50% de ${ranked.length} avaliados simultaneamente.`
        )
      );
      if (triggered.length) {
        const hlBtn = el('button', 'decision-mini-btn', 'Destacar ativos no grafo');
        hlBtn.type = 'button';
        hlBtn.addEventListener('click', () => {
          actions.openGraphWithHighlight?.(triggered);
        });
        actionsRow.append(hlBtn);
      }
      outEl.append(actionsRow);

      const list = el('div', 'decision-principles-list');
      for (const item of ranked) {
        const row = renderProbRow(item.id, item.noul, item.noul >= 0.65, SKILLS[item.id] ? () => {
          actions.openCard?.(item.id);
        } : null);
        row.title = SKILLS[item.id]?.pt || item.id;
        list.append(row);
      }
      outEl.append(list);
    } catch (err) {
      renderError(outEl, err);
    } finally {
      setBusy(runBtn, false, 'Auditar 24 princípios');
    }
  }

  runBtn.addEventListener('click', run);
}
