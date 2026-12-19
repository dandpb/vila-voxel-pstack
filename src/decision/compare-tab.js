import {
  PRINCIPLES_PRESETS,
  buildMultimodalInput,
  buildRouterQuestions,
  buildPrinciplesQuestions,
  buildCompareDefaultQuestions,
  compareDecisions,
} from '../decision-lab.js';
import { el } from '../dom.js';
import { fmtPct, fmtNum, renderProbRow, renderError, setBusy, bindTextPresets } from './helpers.js';

export function renderCompareResults(container, cmp) {
  container.replaceChildren();
  const summary = el('div', 'decision-usage');
  const sign = cmp.latencyDeltaMs >= 0 ? '+' : '';
  const out2 = cmp.decision2.usage?.total_output_tokens ?? 0;
  const out1 = cmp.decision1.usage?.total_output_tokens ?? 0;
  const outLabel =
    out2 === 0 && out1 === 0
      ? 'Ambos com 0 tokens de saída'
      : `Saída: D2 ${out2} · D1 ${out1} tokens`;
  summary.append(
    el('span', 'decision-usage-pill', `Decision 2: ${cmp.decision2.elapsedMs} ms`),
    el('span', 'decision-usage-pill', `Decision 1: ${cmp.decision1.elapsedMs} ms`),
    el('span', 'decision-usage-pill', `Delta latência (D2 - D1): ${sign}${cmp.latencyDeltaMs} ms`),
    el('span', 'decision-usage-pill zero', outLabel)
  );
  container.append(summary);

  const grid = el('div', 'decision-compare-grid');
  for (const key of Object.keys(cmp.decision2.answers || {})) {
    const a2 = cmp.decision2.answers?.[key];
    const a1 = cmp.decision1.answers?.[key];
    const diff = cmp.diffs?.[key];
    const card = el('article', 'decision-card');
    card.append(el('h3', null, `${key} (${a2?.type || a1?.type || ''})`));

    const cols = el('div', 'decision-compare-cols');
    const col2 = el('div', 'decision-compare-col');
    col2.append(el('strong', null, 'gemini-decision-2'));
    const col1 = el('div', 'decision-compare-col');
    col1.append(el('strong', null, 'gemini-decision-1'));

    if (a2?.type === 'noul' && a1?.type === 'noul') {
      col2.append(renderProbRow('P(sim)', a2.noul, a2.noul >= 0.5));
      col2.append(el('p', 'decision-meta-note', `Confiança: ${fmtPct(a2.confidence)}`));
      col1.append(renderProbRow('P(sim)', a1.noul, a1.noul >= 0.5));
      col1.append(el('p', 'decision-meta-note', `Confiança: ${fmtPct(a1.confidence)}`));
    } else if (a2?.type === 'choice' && a1?.type === 'choice') {
      col2.append(el('p', 'decision-meta-highlight', `${a2.choice} (${fmtPct(a2.confidence)})`));
      col1.append(el('p', 'decision-meta-highlight', `${a1.choice} (${fmtPct(a1.confidence)})`));
      const top2 = Object.entries(a2.probabilities || {}).sort((a, b) => b[1] - a[1]).slice(0, 3);
      const top1 = Object.entries(a1.probabilities || {}).sort((a, b) => b[1] - a[1]).slice(0, 3);
      for (const [k, p] of top2) col2.append(renderProbRow(k, p, k === a2.choice));
      for (const [k, p] of top1) col1.append(renderProbRow(k, p, k === a1.choice));
    } else if (a2?.type === 'score' && a1?.type === 'score') {
      col2.append(
        el('p', 'decision-meta-highlight', `Score: ${fmtNum(a2.score, 2)} · Conf. spread-aware: ${fmtPct(a2.confidence)}`)
      );
      col1.append(
        el('p', 'decision-meta-highlight', `Score: ${fmtNum(a1.score, 2)} · Conf. max-prob: ${fmtPct(a1.confidence)}`)
      );
      for (const [lvl, p] of Object.entries(a2.probabilities || {}).sort((a, b) => Number(a[0]) - Number(b[0]))) {
        col2.append(renderProbRow(`Nível ${lvl}`, p, false));
      }
      for (const [lvl, p] of Object.entries(a1.probabilities || {}).sort((a, b) => Number(a[0]) - Number(b[0]))) {
        col1.append(renderProbRow(`Nível ${lvl}`, p, false));
      }
    }

    cols.append(col2, col1);
    card.append(cols);

    if (diff) {
      let deltaText = '';
      if (diff.type === 'noul') {
        deltaText = `Δ P(sim): ${diff.noulDelta >= 0 ? '+' : ''}${fmtNum(diff.noulDelta, 4)} · Δ Confiança: ${diff.confidenceDelta >= 0 ? '+' : ''}${fmtNum(diff.confidenceDelta, 4)}`;
      } else if (diff.type === 'choice') {
        deltaText = `${diff.sameChoice ? 'Mesma escolha vencedora' : `Divergência: D2=${diff.choice2} vs D1=${diff.choice1}`} · Δ Confiança: ${diff.confidenceDelta >= 0 ? '+' : ''}${fmtNum(diff.confidenceDelta, 4)}`;
      } else if (diff.type === 'score') {
        deltaText = `Δ Score: ${diff.scoreDelta >= 0 ? '+' : ''}${fmtNum(diff.scoreDelta, 3)} · Δ Confiança: ${diff.confidenceDelta >= 0 ? '+' : ''}${fmtNum(diff.confidenceDelta, 4)}`;
      }
      card.append(el('p', 'decision-diff-note', deltaText));
    }

    grid.append(card);
  }
  container.append(grid);
}

export function setupCompareTab({ $, getApiKey, getAttachment }) {
  const presetsEl = $('decision-compare-presets');
  const inputEl = $('decision-compare-input');
  const suiteSelect = $('decision-compare-suite');
  const runBtn = $('decision-compare-run');
  const outEl = $('decision-compare-out');

  bindTextPresets(presetsEl, inputEl, PRINCIPLES_PRESETS);

  async function run() {
    setBusy(runBtn, true, 'Comparar Decision 1 vs 2', 'Comparando modelos…');
    outEl.replaceChildren(
      el('p', 'decision-loading', 'Executando gemini-decision-2 e gemini-decision-1 em paralelo…')
    );
    try {
      const input = buildMultimodalInput({
        text: inputEl.value,
        attachment: getAttachment(),
      });
      const suite = suiteSelect.value;
      const questions =
        suite === 'router'
          ? buildRouterQuestions()
          : suite === 'principles'
            ? buildPrinciplesQuestions()
            : buildCompareDefaultQuestions();
      const cmp = await compareDecisions({ input, questions, apiKey: getApiKey() });
      renderCompareResults(outEl, cmp);
    } catch (err) {
      renderError(outEl, err);
    } finally {
      setBusy(runBtn, false, 'Comparar Decision 1 vs 2');
    }
  }

  runBtn.addEventListener('click', run);
}
