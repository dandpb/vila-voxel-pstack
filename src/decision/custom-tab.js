import {
  DEFAULT_MODEL,
  CUSTOM_PRESETS,
  buildMultimodalInput,
  evaluateDecision,
  compareDecisions,
} from '../decision-lab.js';
import { el } from '../dom.js';
import { fmtPct, fmtNum, renderUsageBar, renderProbRow, renderError, setBusy } from './helpers.js';
import { renderCompareResults } from './compare-tab.js';

export function setupCustomTab({ $, actions, getModel, getApiKey, getAttachment }) {
  const presetsEl = $('decision-custom-presets');
  const inputEl = $('decision-custom-input');
  const addNoulBtn = $('decision-add-noul');
  const addChoiceBtn = $('decision-add-choice');
  const addScoreBtn = $('decision-add-score');
  const toggleJsonBtn = $('decision-toggle-json');
  const questionListEl = $('decision-question-list');
  const jsonEl = $('decision-custom-json');
  const runBtn = $('decision-custom-run');
  const compareBtn = $('decision-custom-compare');
  const outEl = $('decision-custom-out');

  let jsonMode = false;
  let customQuestions = structuredClone(CUSTOM_PRESETS[0].questions);

  function renderQuestionBuilder() {
    questionListEl.replaceChildren();
    const entries = Object.entries(customQuestions);
    if (!entries.length) {
      questionListEl.append(
        el('p', 'decision-meta-note', 'Nenhuma pergunta ainda. Adicione uma pergunta acima.')
      );
      return;
    }

    for (const [key, q] of entries) {
      const row = el('div', 'decision-q-item');
      const header = el('div', 'decision-q-head');

      const keyEdit = el('input', 'decision-q-key');
      keyEdit.type = 'text';
      keyEdit.value = key;
      keyEdit.setAttribute('aria-label', 'Chave da pergunta');
      keyEdit.addEventListener('change', () => {
        const nextKey = keyEdit.value.trim();
        if (!nextKey || nextKey === key || Object.hasOwn(customQuestions, nextKey)) {
          keyEdit.value = key;
          return;
        }
        const rebuilt = {};
        for (const [k, v] of Object.entries(customQuestions)) {
          rebuilt[k === key ? nextKey : k] = v;
        }
        customQuestions = rebuilt;
        renderQuestionBuilder();
      });

      const removeBtn = el('button', 'decision-mini-btn', 'Remover');
      removeBtn.type = 'button';
      removeBtn.addEventListener('click', () => {
        delete customQuestions[key];
        renderQuestionBuilder();
      });
      header.append(keyEdit, el('span', 'decision-type-pill', q.type), removeBtn);
      row.append(header);

      const instr = el('input', 'decision-q-instr');
      instr.type = 'text';
      instr.value = q.instructions || '';
      instr.placeholder = 'Escreva a pergunta completa (o modelo não vê a chave)';
      instr.addEventListener('input', () => {
        q.instructions = instr.value;
      });
      row.append(instr);

      if (q.type === 'choice') {
        const criteriaArea = el('textarea', 'decision-q-criteria');
        criteriaArea.rows = 3;
        criteriaArea.placeholder = 'Uma opção por linha no formato chave: descrição';
        criteriaArea.value = Object.entries(q.criteria || {})
          .map(([opt, desc]) => `${opt}: ${desc}`)
          .join('\n');
        criteriaArea.addEventListener('input', () => {
          const next = {};
          for (const line of criteriaArea.value.split('\n')) {
            const trimmed = line.trim();
            if (!trimmed) continue;
            const sep = trimmed.indexOf(':');
            if (sep > 0) {
              const opt = trimmed.slice(0, sep).trim();
              const desc = trimmed.slice(sep + 1).trim();
              if (opt) next[opt] = desc;
            } else {
              next[trimmed] = '';
            }
          }
          q.criteria = next;
        });
        row.append(criteriaArea);
      } else if (q.type === 'score') {
        const criteriaArea = el('textarea', 'decision-q-criteria');
        criteriaArea.rows = 3;
        criteriaArea.placeholder = 'Níveis ordenados do menor (0) para o maior, um por linha';
        criteriaArea.value = (q.criteria || []).join('\n');
        criteriaArea.addEventListener('input', () => {
          q.criteria = criteriaArea.value
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean);
        });
        row.append(criteriaArea);
      }

      questionListEl.append(row);
    }
  }

  CUSTOM_PRESETS.forEach((preset, idx) => {
    const btn = el('button', 'relate-preset', preset.label);
    btn.type = 'button';
    btn.addEventListener('click', () => {
      inputEl.value = preset.input;
      customQuestions = structuredClone(preset.questions);
      if (jsonMode) jsonEl.value = JSON.stringify(customQuestions, null, 2);
      renderQuestionBuilder();
    });
    presetsEl.append(btn);
    if (idx === 0) inputEl.value = preset.input;
  });
  renderQuestionBuilder();

  function addQuestion(type) {
    if (jsonMode) {
      try {
        customQuestions = JSON.parse(jsonEl.value || '{}');
      } catch {
        actions.toast?.('Corrija o JSON antes de adicionar pelo construtor.');
        return;
      }
    }
    let idx = Object.keys(customQuestions).length + 1;
    let key = `${type}_${idx}`;
    while (Object.hasOwn(customQuestions, key)) {
      idx += 1;
      key = `${type}_${idx}`;
    }
    if (type === 'noul') {
      customQuestions[key] = { type: 'noul', instructions: 'A condição se aplica à entrada?' };
    } else if (type === 'choice') {
      customQuestions[key] = {
        type: 'choice',
        instructions: 'Qual categoria descreve melhor a entrada?',
        criteria: { opcao_a: 'Descrição A', opcao_b: 'Descrição B', other: 'Outro caso' },
      };
    } else {
      customQuestions[key] = {
        type: 'score',
        instructions: 'Avalie a entrada na escala de 0 a 2.',
        criteria: ['Baixo', 'Médio', 'Alto'],
      };
    }
    if (jsonMode) jsonEl.value = JSON.stringify(customQuestions, null, 2);
    renderQuestionBuilder();
  }

  addNoulBtn.addEventListener('click', () => addQuestion('noul'));
  addChoiceBtn.addEventListener('click', () => addQuestion('choice'));
  addScoreBtn.addEventListener('click', () => addQuestion('score'));

  toggleJsonBtn.addEventListener('click', () => {
    if (!jsonMode) {
      jsonEl.value = JSON.stringify(customQuestions, null, 2);
      jsonMode = true;
      questionListEl.hidden = true;
      jsonEl.hidden = false;
      toggleJsonBtn.textContent = 'Usar construtor visual';
    } else {
      try {
        customQuestions = JSON.parse(jsonEl.value || '{}');
        jsonMode = false;
        questionListEl.hidden = false;
        jsonEl.hidden = true;
        toggleJsonBtn.textContent = 'Editar JSON bruto';
        renderQuestionBuilder();
      } catch (err) {
        renderError(outEl, new Error(`JSON inválido: ${err.message}`));
      }
    }
  });

  function getActiveQuestions() {
    if (!jsonMode) return customQuestions;
    try {
      return JSON.parse(jsonEl.value || '{}');
    } catch (err) {
      throw new Error(`JSON das perguntas inválido: ${err.message}`);
    }
  }

  function renderGenericAnswers(res) {
    outEl.replaceChildren(renderUsageBar(res));
    const grid = el('div', 'decision-cards-grid');
    for (const [key, ans] of Object.entries(res.answers || {})) {
      const card = el('article', 'decision-card');
      card.append(el('h3', null, `${key} · ${ans.type}`));
      if (ans.type === 'noul') {
        card.append(renderProbRow('P(sim)', ans.noul, (ans.noul ?? 0) >= 0.5));
        card.append(el('p', 'decision-meta-note', `Confiança: ${fmtPct(ans.confidence)}`));
      } else if (ans.type === 'choice') {
        card.append(el('p', 'decision-meta-highlight', `Vencedor: ${ans.choice} (${fmtPct(ans.confidence)})`));
        for (const [opt, p] of Object.entries(ans.probabilities || {}).sort((a, b) => b[1] - a[1])) {
          card.append(renderProbRow(opt, p, opt === ans.choice));
        }
      } else if (ans.type === 'score') {
        card.append(
          el(
            'p',
            'decision-meta-highlight',
            `Score esperado: ${fmtNum(ans.score, 2)} · Confiança: ${fmtPct(ans.confidence)}`
          )
        );
        const legend = ans.legend || {};
        for (const [lvl, p] of Object.entries(ans.probabilities || {}).sort((a, b) => Number(a[0]) - Number(b[0]))) {
          card.append(renderProbRow(`${lvl}: ${legend[lvl] || ''}`, p, false));
        }
      }
      grid.append(card);
    }
    outEl.append(grid);

    const details = el('details', 'decision-raw');
    details.append(el('summary', null, 'Ver JSON bruto da resposta'));
    details.append(el('pre', null, JSON.stringify(res, null, 2)));
    outEl.append(details);
  }

  runBtn.addEventListener('click', async () => {
    setBusy(runBtn, true, 'Executar Decision');
    compareBtn.disabled = true;
    outEl.replaceChildren(el('p', 'decision-loading', 'Executando Gemini Decisions API…'));
    try {
      const questions = getActiveQuestions();
      const input = buildMultimodalInput({
        text: inputEl.value,
        attachment: getAttachment(),
      });
      const res = await evaluateDecision({
        model: getModel() || DEFAULT_MODEL,
        input,
        questions,
        apiKey: getApiKey(),
      });
      renderGenericAnswers(res);
    } catch (err) {
      renderError(outEl, err);
    } finally {
      setBusy(runBtn, false, 'Executar Decision');
      compareBtn.disabled = false;
    }
  });

  compareBtn.addEventListener('click', async () => {
    setBusy(compareBtn, true, 'Comparar 1 vs 2', 'Comparando…');
    runBtn.disabled = true;
    outEl.replaceChildren(
      el('p', 'decision-loading', 'Comparando gemini-decision-2 e gemini-decision-1…')
    );
    try {
      const questions = getActiveQuestions();
      const input = buildMultimodalInput({
        text: inputEl.value,
        attachment: getAttachment(),
      });
      const cmp = await compareDecisions({ input, questions, apiKey: getApiKey() });
      renderCompareResults(outEl, cmp);
    } catch (err) {
      renderError(outEl, err);
    } finally {
      setBusy(compareBtn, false, 'Comparar 1 vs 2');
      runBtn.disabled = false;
    }
  });
}
