import { el } from '../dom.js';

export function fmtPct(value) {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return '0.0%';
  return `${(num * 100).toFixed(1)}%`;
}

export function fmtNum(value, digits = 3) {
  const num = Number(value ?? 0);
  return Number.isFinite(num) ? num.toFixed(digits) : '0';
}

export function readFileAsBase64(file) {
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

export function renderUsageBar(res) {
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
}

export function renderProbRow(label, prob, isWinner = false, onClickLabel = null) {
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
  const numericProb = Number(prob);
  const pct = Number.isFinite(numericProb) ? numericProb * 100 : 0;
  fill.style.width = `${Math.max(1, Math.min(100, pct)).toFixed(1)}%`;
  track.append(fill);
  row.append(labelNode, track, el('span', 'decision-prob-val', fmtPct(prob)));
  return row;
}

export function renderError(container, err) {
  container.replaceChildren(el('p', 'decision-error', err?.message || String(err)));
}

export function setBusy(btn, busy, idleText, busyText = 'Consultando…') {
  btn.disabled = busy;
  btn.setAttribute('aria-busy', String(busy));
  btn.textContent = busy ? busyText : idleText;
}

export function bindTextPresets(container, inputEl, presets) {
  presets.forEach((preset, idx) => {
    const btn = el('button', 'relate-preset', preset.label);
    btn.type = 'button';
    btn.addEventListener('click', () => {
      inputEl.value = preset.text;
    });
    container.append(btn);
    if (idx === 0) inputEl.value = preset.text;
  });
}
