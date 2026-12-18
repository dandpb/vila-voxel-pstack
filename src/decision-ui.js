import { SKILLS, BLOCOS, PLAYBOOKS } from './data/skills.js';
import {
  DEFAULT_MODEL,
  MEDIA_LIMITS,
  ROUTER_PRESETS,
  PRINCIPLES_PRESETS,
  CUSTOM_PRESETS,
  detectMediaBlockType,
  buildMultimodalInput,
  buildRouterQuestions,
  buildPrinciplesQuestions,
  buildCompareDefaultQuestions,
  checkServerStatus,
  evaluateDecision,
  compareDecisions,
} from './decision-lab.js';

const BLOCK_BY_ID = Object.fromEntries(BLOCOS.map((b) => [b.id, b]));
const PLAYBOOK_BY_ID = Object.fromEntries(PLAYBOOKS.map((p) => [p.id, p]));
const SESSION_KEY_STORAGE = 'vila_gemini_api_key';

const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};

function fmtPct(value) {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return '0.0%';
  return `${(num * 100).toFixed(1)}%`;
}

function fmtNum(value, digits = 3) {
  const num = Number(value ?? 0);
  return Number.isFinite(num) ? num.toFixed(digits) : '0';
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const comma = result.indexOf(',');
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(new Error('Não foi possível ler o arquivo selecionado.'));
    reader.readAsDataURL(file);
  });
}

export function initDecisionUI({ root, actions }) {
  const $ = (id) => root.querySelector(`#${id}`) || document.getElementById(id);

  const modelSelect = $('decision-model');
  const connStatus = $('decision-conn-status');
  const keyToggle = $('decision-key-toggle');
  const keyBar = $('decision-key-bar');
  const keyInput = $('decision-api-key');
  const keySaveBtn = $('decision-key-save');
  const keyClearBtn = $('decision-key-clear');

  const fileInput = $('decision-file');
  const captureBtn = $('decision-capture-3d');
  const resSelect = $('decision-resolution');
  const attachPill = $('decision-attachment-pill');
  const attachName = $('decision-attachment-name');
  const attachRemove = $('decision-attachment-remove');

  const tabs = [...root.querySelectorAll('.decision-tab')];
  const panes = [...root.querySelectorAll('.decision-pane')];

  const routerPresetsEl = $('decision-router-presets');
  const routerInput = $('decision-router-input');
  const thresholdSlider = $('decision-threshold');
  const thresholdVal = $('decision-threshold-val');
  const routerRunBtn = $('decision-router-run');
  const routerOut = $('decision-router-out');

  const principlesPresetsEl = $('decision-principles-presets');
  const principlesInput = $('decision-principles-input');
  const principlesRunBtn = $('decision-principles-run');
  const principlesOut = $('decision-principles-out');

  const comparePresetsEl = $('decision-compare-presets');
  const compareInput = $('decision-compare-input');
  const compareSuite = $('decision-compare-suite');
  const compareRunBtn = $('decision-compare-run');
  const compareOut = $('decision-compare-out');

  const customPresetsEl = $('decision-custom-presets');
  const customInput = $('decision-custom-input');
  const addNoulBtn = $('decision-add-noul');
  const addChoiceBtn = $('decision-add-choice');
  const addScoreBtn = $('decision-add-score');
  const toggleJsonBtn = $('decision-toggle-json');
  const questionListEl = $('decision-question-list');
  const customJsonEl = $('decision-custom-json');
  const customRunBtn = $('decision-custom-run');
  const customCompareBtn = $('decision-custom-compare');
  const customOut = $('decision-custom-out');

  let activeTab = 'router';
  let serverAvailable = false;
  let attachment = null;
  let jsonMode = false;
  let customQuestions = structuredClone(CUSTOM_PRESETS[0].questions);

  const getApiKey = () => {
    try {
      return sessionStorage.getItem(SESSION_KEY_STORAGE) || '';
    } catch {
      return '';
    }
  };

  const setApiKey = (val) => {
    try {
      if (val) sessionStorage.setItem(SESSION_KEY_STORAGE, val);
      else sessionStorage.removeItem(SESSION_KEY_STORAGE);
    } catch {
      // ignore storage failure in restricted contexts
    }
  };

  const updateConnectionStatus = () => {
    const hasKey = Boolean(getApiKey().trim());
    if (hasKey) {
      connStatus.dataset.state = 'ready';
      connStatus.textContent = 'Chave BYOK ativa (direto do navegador)';
    } else if (serverAvailable) {
      connStatus.dataset.state = 'ready';
      connStatus.textContent = 'Proxy local ativo (GEMINI_API_KEY)';
    } else {
      connStatus.dataset.state = 'missing';
      connStatus.textContent = 'Sem chave no servidor — informe sua chave BYOK';
    }
  };

  const refreshStatus = async () => {
    const status = await checkServerStatus();
    serverAvailable = status.available;
    updateConnectionStatus();
  };

  const initialKey = getApiKey();
  if (initialKey) keyInput.value = initialKey;
  refreshStatus();

  keyToggle.addEventListener('click', () => {
    const opening = keyBar.hidden;
    keyBar.hidden = !opening;
    keyToggle.setAttribute('aria-expanded', String(opening));
    if (opening) keyInput.focus();
  });

  keySaveBtn.addEventListener('click', () => {
    const val = keyInput.value.trim();
    setApiKey(val);
    updateConnectionStatus();
    if (val) {
      keyBar.hidden = true;
      keyToggle.setAttribute('aria-expanded', 'false');
      actions.toast?.('Chave API salva nesta sessão.');
    }
  });

  keyClearBtn.addEventListener('click', () => {
    keyInput.value = '';
    setApiKey('');
    updateConnectionStatus();
    actions.toast?.('Chave API removida da sessão.');
  });

  const syncAttachmentUI = () => {
    const ultraOpt = resSelect.querySelector('option[value="ultra_high"]');
    if (!attachment) {
      attachPill.hidden = true;
      attachName.textContent = '';
      resSelect.disabled = false;
      if (ultraOpt) ultraOpt.disabled = false;
      return;
    }

    const blockType = detectMediaBlockType(attachment.mimeType);
    attachPill.hidden = false;
    attachName.textContent = `${attachment.name} (${blockType || attachment.mimeType})`;
    if (blockType === 'audio') {
      resSelect.disabled = true;
    } else {
      resSelect.disabled = false;
      if (ultraOpt) ultraOpt.disabled = blockType !== 'image';
      if (blockType !== 'image' && resSelect.value === 'ultra_high') {
        resSelect.value = 'high';
      }
    }
  };

  fileInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    fileInput.value = '';
    if (!file) return;
    if (file.size > MEDIA_LIMITS.maxClientBytes) {
      actions.toast?.('Arquivo acima de 15 MB. Escolha um arquivo menor.');
      return;
    }
    const mimeType = file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : '');
    const blockType = detectMediaBlockType(mimeType);
    if (!blockType) {
      actions.toast?.(`Formato não suportado: ${mimeType || file.name}`);
      return;
    }
    try {
      const data = await readFileAsBase64(file);
      attachment = {
        data,
        mimeType,
        name: file.name,
        resolution: resSelect.value,
      };
      syncAttachmentUI();
    } catch (err) {
      actions.toast?.(err.message);
    }
  });

  captureBtn.addEventListener('click', () => {
    const snap = actions.captureSceneSnapshot?.();
    if (!snap) {
      actions.toast?.('Não foi possível capturar o canvas 3D.');
      return;
    }
    attachment = {
      data: snap.data,
      mimeType: snap.mimeType,
      name: snap.name || 'cena-vila-3d.jpg',
      resolution: resSelect.value,
    };
    syncAttachmentUI();
    actions.toast?.('Cena 3D capturada como anexo multimodal.');
  });

  resSelect.addEventListener('change', () => {
    if (attachment) attachment.resolution = resSelect.value;
  });

  attachRemove.addEventListener('click', () => {
    attachment = null;
    syncAttachmentUI();
  });

  const setActiveTab = (tabName) => {
    activeTab = tabName;
    for (const btn of tabs) {
      const isMatch = btn.dataset.tab === tabName;
      btn.setAttribute('aria-selected', String(isMatch));
      btn.classList.toggle('active', isMatch);
    }
    for (const pane of panes) {
      pane.hidden = pane.dataset.pane !== tabName;
    }
  };

  for (const btn of tabs) {
    btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
  }

  const getCurrentAttachment = () =>
    attachment ? { ...attachment, resolution: resSelect.value } : null;

  const renderUsageBar = (res) => {
    const bar = el('div', 'decision-usage');
    const usage = res.usage || {};
    const inTokens = usage.total_input_tokens ?? usage.total_tokens ?? '—';
    const outTokens = usage.total_output_tokens ?? 0;
    const modalities = (usage.input_tokens_by_modality || [])
      .map((m) => `${m.modality}: ${m.tokens}`)
      .join(' · ');

    bar.append(
      el('span', 'decision-usage-pill', `${res.model}`),
      el('span', 'decision-usage-pill', `${res.elapsedMs} ms`),
      el('span', 'decision-usage-pill', `Entrada: ${inTokens} tokens${modalities ? ` (${modalities})` : ''}`),
      el('span', 'decision-usage-pill zero', `Saída: ${outTokens} tokens`),
      el('span', 'decision-usage-pill', res.source === 'browser' ? 'Via Browser SDK' : 'Via Proxy Local')
    );
    return bar;
  };

  const renderProbRow = (label, prob, isWinner = false, onClickLabel = null) => {
    const row = el('div', `decision-prob-row${isWinner ? ' winner' : ''}`);
    let labelNode;
    if (onClickLabel) {
      labelNode = el('button', 'decision-skill-link', label);
      labelNode.type = 'button';
      labelNode.addEventListener('click', onClickLabel);
    } else {
      labelNode = el('span', 'decision-prob-label', label);
    }
    const track = el('div', 'decision-prob-track');
    const fill = el('div', 'decision-prob-fill');
    fill.style.width = `${Math.max(1, Math.min(100, Number(prob || 0) * 100)).toFixed(1)}%`;
    track.append(fill);
    const pct = el('span', 'decision-prob-val', fmtPct(prob));
    row.append(labelNode, track, pct);
    return row;
  };

  const renderError = (container, err) => {
    container.replaceChildren(el('p', 'decision-error', err?.message || String(err)));
  };

  const setBusy = (btn, busy, idleText, busyText = 'Consultando…') => {
    btn.disabled = busy;
    btn.setAttribute('aria-busy', String(busy));
    btn.textContent = busy ? busyText : idleText;
  };

  // --- TAB 1: ROUTER ---
  ROUTER_PRESETS.forEach((preset, idx) => {
    const btn = el('button', 'relate-preset', preset.label);
    btn.type = 'button';
    btn.addEventListener('click', () => {
      routerInput.value = preset.text;
    });
    routerPresetsEl.append(btn);
    if (idx === 0) routerInput.value = preset.text;
  });

  thresholdSlider.addEventListener('input', () => {
    thresholdVal.textContent = Number(thresholdSlider.value).toFixed(2);
  });

  const skillActionButtons = (skillId) => {
    const wrap = el('div', 'decision-card-actions');
    const openBtn = el('button', 'decision-mini-btn', 'Abrir cartão');
    openBtn.type = 'button';
    openBtn.addEventListener('click', () => {
      actions.closeDecision?.();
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
  };

  const runRouter = async () => {
    setBusy(routerRunBtn, true, 'Rotear nas 60 skills', 'Roteando 60 skills…');
    routerOut.replaceChildren(el('p', 'decision-loading', 'Avaliando tarefa contra 60 skills, 7 bairros e 22 playbooks…'));
    try {
      const input = buildMultimodalInput({
        text: routerInput.value,
        attachment: getCurrentAttachment(),
      });
      const res = await evaluateDecision({
        model: modelSelect.value || DEFAULT_MODEL,
        input,
        questions: buildRouterQuestions(),
        apiKey: getApiKey(),
      });

      const threshold = Number(thresholdSlider.value || 0.65);
      const { is_engineering_task, best_skill, best_bairro, best_playbook, complexity_risk } = res.answers || {};
      routerOut.replaceChildren(renderUsageBar(res));

      const grid = el('div', 'decision-cards-grid');

      // Card 1: Scope check + Auto-route verdict
      if (is_engineering_task) {
        const card = el('article', 'decision-card');
        const pYes = is_engineering_task.noul ?? 0;
        const conf = is_engineering_task.confidence ?? 0;
        const skillConf = best_skill?.confidence ?? 0;
        const autoRoute = pYes >= threshold && skillConf >= threshold && best_skill?.choice !== 'other';

        card.append(el('h3', null, 'Veredito de roteamento'));
        card.append(
          el(
            'p',
            `decision-verdict ${autoRoute ? 'ok' : 'warn'}`,
            autoRoute
              ? `Roteamento automático aprovado (confiança ≥ ${threshold.toFixed(2)})`
              : `Confiança abaixo de ${threshold.toFixed(2)} — revisar opções antes de agir`
          )
        );
        card.append(renderProbRow('É tarefa de engenharia? (noul)', pYes, pYes >= 0.5));
        card.append(el('p', 'decision-meta-note', `Confiança do escopo: ${fmtPct(conf)}`));
        grid.append(card);
      }

      // Card 2: Top 5 Skills
      if (best_skill?.type === 'choice') {
        const card = el('article', 'decision-card wide');
        const topList = Object.entries(best_skill.probabilities || {})
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5);
        const topId = best_skill.choice;
        card.append(el('h3', null, `Top skills entre 60 (+ other) · Confiança ${fmtPct(best_skill.confidence)}`));
        for (const [id, prob] of topList) {
          const skill = SKILLS[id];
          const clickable = skill
            ? () => {
                actions.closeDecision?.();
                actions.openCard?.(id);
              }
            : null;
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
              actions.closeDecision?.();
              actions.openGraphWithHighlight?.(topIds);
            });
            footer.append(graphBtn);
          }
          card.append(footer);
        }
        grid.append(card);
      }

      // Card 3: Bairro & Playbook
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

      // Card 4: Complexity Score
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

      routerOut.append(grid);
    } catch (err) {
      renderError(routerOut, err);
    } finally {
      setBusy(routerRunBtn, false, 'Rotear nas 60 skills');
    }
  };
  routerRunBtn.addEventListener('click', runRouter);

  // --- TAB 2: 24 PRINCIPLES ---
  PRINCIPLES_PRESETS.forEach((preset, idx) => {
    const btn = el('button', 'relate-preset', preset.label);
    btn.type = 'button';
    btn.addEventListener('click', () => {
      principlesInput.value = preset.text;
    });
    principlesPresetsEl.append(btn);
    if (idx === 0) principlesInput.value = preset.text;
  });

  const runPrinciples = async () => {
    setBusy(principlesRunBtn, true, 'Auditar 24 princípios', 'Auditando 24 princípios…');
    principlesOut.replaceChildren(el('p', 'decision-loading', 'Avaliando 24 perguntas noul em paralelo em uma única chamada…'));
    try {
      const input = buildMultimodalInput({
        text: principlesInput.value,
        attachment: getCurrentAttachment(),
      });
      const res = await evaluateDecision({
        model: modelSelect.value || DEFAULT_MODEL,
        input,
        questions: buildPrinciplesQuestions(),
        apiKey: getApiKey(),
      });

      principlesOut.replaceChildren(renderUsageBar(res));

      const ranked = Object.entries(res.answers || {})
        .map(([id, ans]) => ({ id, noul: ans?.noul ?? 0, confidence: ans?.confidence ?? 0 }))
        .sort((a, b) => b.noul - a.noul);

      const triggered = ranked.filter((item) => item.noul >= 0.5).map((item) => item.id);

      const actionsRow = el('div', 'decision-toolbar');
      actionsRow.append(
        el(
          'span',
          'decision-meta-note',
          `${triggered.length} princípio(s) com P(sim) ≥ 50% de 24 avaliados simultaneamente.`
        )
      );
      if (triggered.length) {
        const hlBtn = el('button', 'decision-mini-btn', 'Destacar ativos no grafo');
        hlBtn.type = 'button';
        hlBtn.addEventListener('click', () => {
          actions.closeDecision?.();
          actions.openGraphWithHighlight?.(triggered);
        });
        actionsRow.append(hlBtn);
      }
      principlesOut.append(actionsRow);

      const list = el('div', 'decision-principles-list');
      for (const item of ranked) {
        const row = renderProbRow(
          item.id,
          item.noul,
          item.noul >= 0.65,
          () => {
            actions.closeDecision?.();
            actions.openCard?.(item.id);
          }
        );
        row.title = SKILLS[item.id]?.pt || item.id;
        list.append(row);
      }
      principlesOut.append(list);
    } catch (err) {
      renderError(principlesOut, err);
    } finally {
      setBusy(principlesRunBtn, false, 'Auditar 24 princípios');
    }
  };
  principlesRunBtn.addEventListener('click', runPrinciples);

  // --- TAB 3: COMPARE DECISION 1 VS 2 ---
  PRINCIPLES_PRESETS.forEach((preset, idx) => {
    const btn = el('button', 'relate-preset', preset.label);
    btn.type = 'button';
    btn.addEventListener('click', () => {
      compareInput.value = preset.text;
    });
    comparePresetsEl.append(btn);
    if (idx === 0) compareInput.value = preset.text;
  });

  const renderCompareResults = (container, cmp) => {
    container.replaceChildren();
    const summary = el('div', 'decision-usage');
    const sign = cmp.latencyDeltaMs >= 0 ? '+' : '';
    summary.append(
      el('span', 'decision-usage-pill', `Decision 2: ${cmp.decision2.elapsedMs} ms`),
      el('span', 'decision-usage-pill', `Decision 1: ${cmp.decision1.elapsedMs} ms`),
      el('span', 'decision-usage-pill', `Delta latência (D2 - D1): ${sign}${cmp.latencyDeltaMs} ms`),
      el('span', 'decision-usage-pill zero', 'Ambos com 0 tokens de saída')
    );
    container.append(summary);

    const grid = el('div', 'decision-compare-grid');
    const keys = Object.keys(cmp.decision2.answers || {});
    for (const key of keys) {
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
        col2.append(el('p', 'decision-meta-highlight', `Score: ${fmtNum(a2.score, 2)} · Conf. spread-aware: ${fmtPct(a2.confidence)}`));
        col1.append(el('p', 'decision-meta-highlight', `Score: ${fmtNum(a1.score, 2)} · Conf. max-prob: ${fmtPct(a1.confidence)}`));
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
  };

  const runCompare = async () => {
    setBusy(compareRunBtn, true, 'Comparar Decision 1 vs 2', 'Comparando modelos…');
    compareOut.replaceChildren(el('p', 'decision-loading', 'Executando gemini-decision-2 e gemini-decision-1 em paralelo…'));
    try {
      const input = buildMultimodalInput({
        text: compareInput.value,
        attachment: getCurrentAttachment(),
      });
      const suite = compareSuite.value;
      const questions =
        suite === 'router'
          ? buildRouterQuestions()
          : suite === 'principles'
            ? buildPrinciplesQuestions()
            : buildCompareDefaultQuestions();
      const cmp = await compareDecisions({ input, questions, apiKey: getApiKey() });
      renderCompareResults(compareOut, cmp);
    } catch (err) {
      renderError(compareOut, err);
    } finally {
      setBusy(compareRunBtn, false, 'Comparar Decision 1 vs 2');
    }
  };
  compareRunBtn.addEventListener('click', runCompare);

  // --- TAB 4: PLAYGROUND ---
  const renderQuestionBuilder = () => {
    questionListEl.replaceChildren();
    const entries = Object.entries(customQuestions);
    if (!entries.length) {
      questionListEl.append(el('p', 'decision-meta-note', 'Nenhuma pergunta ainda. Adicione uma pergunta acima.'));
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
        if (!nextKey || nextKey === key || customQuestions[nextKey]) {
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

      const typeBadge = el('span', 'decision-type-pill', q.type);
      const removeBtn = el('button', 'decision-mini-btn', 'Remover');
      removeBtn.type = 'button';
      removeBtn.addEventListener('click', () => {
        delete customQuestions[key];
        renderQuestionBuilder();
      });
      header.append(keyEdit, typeBadge, removeBtn);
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
  };

  CUSTOM_PRESETS.forEach((preset, idx) => {
    const btn = el('button', 'relate-preset', preset.label);
    btn.type = 'button';
    btn.addEventListener('click', () => {
      customInput.value = preset.input;
      customQuestions = structuredClone(preset.questions);
      if (jsonMode) customJsonEl.value = JSON.stringify(customQuestions, null, 2);
      renderQuestionBuilder();
    });
    customPresetsEl.append(btn);
    if (idx === 0) {
      customInput.value = preset.input;
    }
  });
  renderQuestionBuilder();

  const addQuestion = (type) => {
    if (jsonMode) {
      try {
        customQuestions = JSON.parse(customJsonEl.value || '{}');
      } catch {
        actions.toast?.('Corrija o JSON antes de adicionar pelo construtor.');
        return;
      }
    }
    let idx = Object.keys(customQuestions).length + 1;
    let key = `${type}_${idx}`;
    while (customQuestions[key]) {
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
    if (jsonMode) customJsonEl.value = JSON.stringify(customQuestions, null, 2);
    renderQuestionBuilder();
  };

  addNoulBtn.addEventListener('click', () => addQuestion('noul'));
  addChoiceBtn.addEventListener('click', () => addQuestion('choice'));
  addScoreBtn.addEventListener('click', () => addQuestion('score'));

  toggleJsonBtn.addEventListener('click', () => {
    if (!jsonMode) {
      customJsonEl.value = JSON.stringify(customQuestions, null, 2);
      jsonMode = true;
      questionListEl.hidden = true;
      customJsonEl.hidden = false;
      toggleJsonBtn.textContent = 'Usar construtor visual';
    } else {
      try {
        customQuestions = JSON.parse(customJsonEl.value || '{}');
        jsonMode = false;
        questionListEl.hidden = false;
        customJsonEl.hidden = true;
        toggleJsonBtn.textContent = 'Editar JSON bruto';
        renderQuestionBuilder();
      } catch (err) {
        renderError(customOut, new Error(`JSON inválido: ${err.message}`));
      }
    }
  });

  const getActiveCustomQuestions = () => {
    if (!jsonMode) return customQuestions;
    try {
      return JSON.parse(customJsonEl.value || '{}');
    } catch (err) {
      throw new Error(`JSON das perguntas inválido: ${err.message}`);
    }
  };

  const renderGenericAnswers = (res) => {
    customOut.replaceChildren(renderUsageBar(res));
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
          el('p', 'decision-meta-highlight', `Score esperado: ${fmtNum(ans.score, 2)} · Confiança: ${fmtPct(ans.confidence)}`)
        );
        const legend = ans.legend || {};
        for (const [lvl, p] of Object.entries(ans.probabilities || {}).sort((a, b) => Number(a[0]) - Number(b[0]))) {
          card.append(renderProbRow(`${lvl}: ${legend[lvl] || ''}`, p, false));
        }
      }
      grid.append(card);
    }
    customOut.append(grid);

    const details = el('details', 'decision-raw');
    details.append(el('summary', null, 'Ver JSON bruto da resposta'));
    const pre = el('pre', null, JSON.stringify(res, null, 2));
    details.append(pre);
    customOut.append(details);
  };

  customRunBtn.addEventListener('click', async () => {
    setBusy(customRunBtn, true, 'Executar Decision');
    customOut.replaceChildren(el('p', 'decision-loading', 'Executando Gemini Decisions API…'));
    try {
      const questions = getActiveCustomQuestions();
      const input = buildMultimodalInput({
        text: customInput.value,
        attachment: getCurrentAttachment(),
      });
      const res = await evaluateDecision({
        model: modelSelect.value || DEFAULT_MODEL,
        input,
        questions,
        apiKey: getApiKey(),
      });
      renderGenericAnswers(res);
    } catch (err) {
      renderError(customOut, err);
    } finally {
      setBusy(customRunBtn, false, 'Executar Decision');
    }
  });

  customCompareBtn.addEventListener('click', async () => {
    setBusy(customCompareBtn, true, 'Comparar 1 vs 2', 'Comparando…');
    customOut.replaceChildren(el('p', 'decision-loading', 'Comparando gemini-decision-2 e gemini-decision-1…'));
    try {
      const questions = getActiveCustomQuestions();
      const input = buildMultimodalInput({
        text: customInput.value,
        attachment: getCurrentAttachment(),
      });
      const cmp = await compareDecisions({ input, questions, apiKey: getApiKey() });
      renderCompareResults(customOut, cmp);
    } catch (err) {
      renderError(customOut, err);
    } finally {
      setBusy(customCompareBtn, false, 'Comparar 1 vs 2');
    }
  });

  return {
    setTab(tabName) {
      if (['router', 'principles', 'compare', 'playground'].includes(tabName)) {
        setActiveTab(tabName);
      }
    },
    refreshStatus,
  };
}
