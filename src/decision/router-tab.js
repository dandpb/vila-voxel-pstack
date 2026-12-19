import { SKILLS, BLOCOS, PLAYBOOKS } from '../data/skills.js';
import {
  DEFAULT_MODEL,
  ROUTER_PRESETS,
  buildMultimodalInput,
  buildRouterQuestions,
  evaluateDecision,
} from '../decision-lab.js';
import { el } from '../dom.js';
import {
  fmtPct,
  fmtNum,
  renderUsageBar,
  renderProbRow,
  renderError,
  setBusy,
  bindTextPresets,
} from './helpers.js';

const BLOCK_BY_ID = Object.fromEntries(BLOCOS.map((b) => [b.id, b]));
const PLAYBOOK_BY_ID = Object.fromEntries(PLAYBOOKS.map((p) => [p.id, p]));

export function setupRouterTab({ $, actions, getModel, getApiKey, getAttachment }) {
  const presetsEl = $('decision-router-presets');
  const inputEl = $('decision-router-input');
  const thresholdSlider = $('decision-threshold');
  const thresholdVal = $('decision-threshold-val');
  const runBtn = $('decision-router-run');
  const outEl = $('decision-router-out');

  bindTextPresets(presetsEl, inputEl, ROUTER_PRESETS);

  thresholdSlider.addEventListener('input', () => {
    thresholdVal.textContent = Number(thresholdSlider.value).toFixed(2);
  });

  function skillActionButtons(skillId) {
    const wrap = el('div', 'decision-card-actions');
    const openBtn = el('button', 'decision-mini-btn', 'Abrir cartão');
    openBtn.type = 'button';
    openBtn.addEventListener('click', () => {
      actions.openCard?.(skillId);
    });
    const goBtn = el('button', 'decision-mini-btn', 'Ir até o prédio');
    goBtn.type = 'button';
    goBtn.addEventListener('click', () => {
      actions.closeDecision?.();
      actions.goToSkill?.(skillId);
    });
    wrap.append(openBtn, goBtn);
    return wrap;
  }

  async function run() {
    setBusy(runBtn, true, 'Rotear nas 60 skills', 'Roteando 60 skills…');
    outEl.replaceChildren(
      el('p', 'decision-loading', 'Avaliando tarefa contra 60 skills, 7 bairros e 22 playbooks…')
    );
    try {
      const input = buildMultimodalInput({
        text: inputEl.value,
        attachment: getAttachment(),
      });
      const res = await evaluateDecision({
        model: getModel() || DEFAULT_MODEL,
        input,
        questions: buildRouterQuestions(),
        apiKey: getApiKey(),
      });

      const threshold = Number(thresholdSlider.value || 0.65);
      const { is_engineering_task, best_skill, best_bairro, best_playbook, complexity_risk } =
        res.answers || {};
      outEl.replaceChildren(renderUsageBar(res));

      const grid = el('div', 'decision-cards-grid');

      if (is_engineering_task) {
        const card = el('article', 'decision-card');
        const pYes = is_engineering_task.noul ?? 0;
        const conf = is_engineering_task.confidence ?? 0;
        const skillConf = best_skill?.confidence ?? 0;
        const autoRoute = pYes >= threshold && skillConf >= threshold && best_skill?.choice !== 'other';

        card.append(
          el('h3', null, 'Veredito de roteamento'),
          el(
            'p',
            `decision-verdict ${autoRoute ? 'ok' : 'warn'}`,
            autoRoute
              ? `Roteamento automático aprovado (confiança ≥ ${threshold.toFixed(2)})`
              : `Confiança abaixo de ${threshold.toFixed(2)} — revisar opções antes de agir`
          ),
          renderProbRow('É tarefa de engenharia? (noul)', pYes, pYes >= 0.5),
          el('p', 'decision-meta-note', `Confiança do escopo: ${fmtPct(conf)}`)
        );
        grid.append(card);
      }

      if (best_skill?.type === 'choice') {
        const card = el('article', 'decision-card wide');
        const topList = Object.entries(best_skill.probabilities || {})
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5);
        const topId = best_skill.choice;
        card.append(el('h3', null, `Top skills entre 60 (+ other) · Confiança ${fmtPct(best_skill.confidence)}`));
        for (const [id, prob] of topList) {
          const clickable = SKILLS[id] ? () => actions.openCard?.(id) : null;
          card.append(renderProbRow(id, prob, id === topId, clickable));
        }
        if (SKILLS[topId]) {
          card.append(el('p', 'decision-meta-note', `${topId}: ${SKILLS[topId].pt}`));
          const footer = el('div', 'decision-card-actions');
          footer.append(skillActionButtons(topId));
          const topIds = topList.map(([id]) => id).filter((id) => SKILLS[id]);
          if (topIds.length) {
            const graphBtn = el('button', 'decision-mini-btn', 'Destacar Top no grafo');
            graphBtn.type = 'button';
            graphBtn.addEventListener('click', () => {
              actions.openGraphWithHighlight?.(topIds);
            });
            footer.append(graphBtn);
          }
          card.append(footer);
        }
        grid.append(card);
      }

      const metaCard = el('article', 'decision-card');
      metaCard.append(el('h3', null, 'Bairro & Playbook sugeridos'));
      if (best_bairro?.type === 'choice') {
        const b = BLOCK_BY_ID[best_bairro.choice];
        metaCard.append(
          el(
            'p',
            'decision-meta-highlight',
            `Bairro: ${b ? `${b.icone} ${b.nome}` : best_bairro.choice} (${fmtPct(best_bairro.confidence)})`
          )
        );
        const topBairros = Object.entries(best_bairro.probabilities || {})
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3);
        for (const [id, prob] of topBairros) {
          metaCard.append(renderProbRow(BLOCK_BY_ID[id]?.nome || id, prob, id === best_bairro.choice));
        }
      }
      if (best_playbook?.type === 'choice') {
        const pb = PLAYBOOK_BY_ID[best_playbook.choice];
        metaCard.append(
          el(
            'p',
            'decision-meta-highlight',
            `Playbook: ${pb ? pb.nome : best_playbook.choice} (${fmtPct(best_playbook.confidence)})`
          )
        );
        if (pb) metaCard.append(el('p', 'decision-meta-note', pb.pt));
      }
      grid.append(metaCard);

      if (complexity_risk?.type === 'score') {
        const card = el('article', 'decision-card');
        card.append(
          el(
            'h3',
            null,
            `Complexidade & Risco: ${fmtNum(complexity_risk.score, 2)} / 3 · Confiança ${fmtPct(complexity_risk.confidence)}`
          )
        );
        const probs = complexity_risk.probabilities || {};
        const legend = complexity_risk.legend || {};
        for (const idx of Object.keys(probs).sort((a, b) => Number(a) - Number(b))) {
          const text = legend[idx] || `Nível ${idx}`;
          card.append(renderProbRow(`${idx}: ${text.split(':')[0]}`, probs[idx], false));
        }
        grid.append(card);
      }

      outEl.append(grid);
    } catch (err) {
      renderError(outEl, err);
    } finally {
      setBusy(runBtn, false, 'Rotear nas 60 skills');
    }
  }

  runBtn.addEventListener('click', run);
}
