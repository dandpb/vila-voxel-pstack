import { SKILLS, BLOCOS, RESUMO } from './data/skills.js';
import { $, el, svg } from './dom.js';
import { EDGE } from './skill-card.js';

function splitId(id, max) {
  if (id.length <= max) return [id];
  const lines = [];
  let line = '';
  for (const part of id.split('-')) {
    const test = line ? line + '-' + part : part;
    if (line && test.length > max) {
      lines.push(line);
      line = part;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function createGraphView({
  root = $('graph'),
  toggleBtn = $('graph-toggle'),
  closeBtn = $('graph-close'),
  edges,
  linkButton,
  onOpenCard,
  onClose,
}) {
  let built = false;
  let filter = null;
  let highlightGraphSkills = null;
  let pulseTimer = null;

  const degree = {};
  for (const edge of edges) {
    degree[edge.de] = (degree[edge.de] || 0) + 1;
    degree[edge.para] = (degree[edge.para] || 0) + 1;
  }

  function build() {
    const colW = 200;
    const W = BLOCOS.length * colW + 20;
    const H = 540;
    const headH = 54;
    const rowH = 37;
    const maxRows = Math.max(...BLOCOS.map((block) => block.skills.length));
    const svgRoot = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'graph-svg' });
    const colGroup = svg('g', { class: 'graph-cols' });
    const positions = {};

    BLOCOS.forEach((block, index) => {
      const x0 = 10 + index * colW;
      const count = block.skills.length;
      const top = headH + ((maxRows - count) * rowH) / 2;
      const panel = svg('rect', {
        x: x0 + 4,
        y: 8,
        width: colW - 8,
        height: H - 16,
        rx: 12,
        class: 'graph-col',
        fill: block.cor,
        stroke: block.cor,
      });

      let first = '';
      let second = '';
      for (const word of block.nome.split(' ')) {
        if ((first + ' ' + word).trim().length <= 18) first = (first + ' ' + word).trim();
        else second = (second + ' ' + word).trim();
      }
      const head = svg('text', { x: x0 + 16, y: 28, class: 'graph-col-name', fill: block.cor });
      head.textContent = block.icone + ' ' + first;
      const head2 = svg('text', { x: x0 + 16, y: 41, class: 'graph-col-name', fill: block.cor });
      head2.textContent = second;
      const total = svg('text', { x: x0 + colW - 16, y: 28, 'text-anchor': 'end', class: 'graph-col-count' });
      total.textContent = String(count);
      colGroup.append(panel, head, head2, total);

      block.skills.forEach((id, j) => {
        positions[id] = { x: x0 + 40, y: top + j * rowH + rowH / 2, block };
      });
    });

    const edgeGroup = svg('g', { class: 'graph-edges' });
    const nodeGroup = svg('g', { class: 'graph-nodes' });
    const defs = svg('defs', {});
    const nodeEls = {};

    const pairs = [];
    const seen = new Map();
    for (const edge of edges) {
      const key = [edge.de, edge.para].sort().join('>');
      if (seen.has(key)) {
        pairs[seen.get(key)].tipadas.push(edge);
        continue;
      }
      seen.set(key, pairs.length);
      pairs.push({ de: edge.de, para: edge.para, tipo: edge.tipo, nota: edge.nota, tipadas: [edge] });
    }
    for (const [id, skill] of Object.entries(SKILLS)) {
      for (const other of [...(skill.chama || []), ...(skill.chamado_por || [])]) {
        if (!positions[other] || other === id) continue;
        const key = [id, other].sort().join('>');
        if (seen.has(key)) continue;
        seen.set(key, pairs.length);
        pairs.push({ de: id, para: other, tipo: null, nota: '', tipadas: [] });
      }
    }

    for (const edge of pairs) {
      const a = positions[edge.de];
      const b = positions[edge.para];
      if (!a || !b) continue;
      const info = EDGE[edge.tipo] || EDGE.outra;
      const sameBlock = a.block === b.block;
      const reach = Math.max(46, Math.abs(b.x - a.x) * 0.5);
      const d = sameBlock
        ? `M${a.x} ${a.y} C${a.x - 34} ${a.y} ${b.x - 34} ${b.y} ${b.x} ${b.y}`
        : `M${a.x} ${a.y} C${a.x + reach} ${a.y} ${b.x - reach} ${b.y} ${b.x} ${b.y}`;
      const byFrom = {};
      for (const typed of edge.tipadas) byFrom[typed.de] = typed;
      const twoWay = edge.tipadas.length > 1 && byFrom[edge.de] && byFrom[edge.para];
      let stroke = info.color;
      if (twoWay) {
        const gradId = 'graph-grad-' + pairs.indexOf(edge);
        const grad = svg('linearGradient', {
          id: gradId,
          gradientUnits: 'userSpaceOnUse',
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
        });
        const first = EDGE[byFrom[edge.de].tipo]?.color || info.color;
        const second = EDGE[byFrom[edge.para].tipo]?.color || info.color;
        for (const [offset, color] of [[0, first], [0.5, first], [0.5, second], [1, second]]) {
          grad.append(svg('stop', { offset, 'stop-color': color }));
        }
        defs.append(grad);
        stroke = `url(#${gradId})`;
      }
      const path = svg('path', {
        d,
        class: 'graph-edge ' + (edge.tipo || 'outra') + (twoWay ? ' two-way' : ''),
        stroke,
      });
      path.dataset.from = edge.de;
      path.dataset.to = edge.para;
      const edgeTitle = svg('title', {});
      edgeTitle.textContent = edge.tipadas.length
        ? edge.tipadas
            .map((t) => t.de + ' ' + (EDGE[t.tipo]?.label || 'outra relação') + ' ' + t.para + (t.nota ? ' — ' + t.nota : ''))
            .join(' · ')
        : edge.de + ' outra relação ' + edge.para;
      path.append(edgeTitle);
      edgeGroup.append(path);
    }

    for (const [id, pos] of Object.entries(positions)) {
      const skill = SKILLS[id];
      const size = Math.min(15, 6 + (degree[id] || 0) * 1.1);
      const group = svg('g', { class: 'graph-node ' + skill.funciona, tabindex: '0', role: 'button' });
      group.dataset.id = id;
      const circle = svg('circle', { cx: pos.x, cy: pos.y, r: size, fill: pos.block.cor });
      const lines = splitId(id, 26);
      const label = svg('text', {
        x: pos.x + size + 6,
        y: pos.y + 3.5 - (lines.length - 1) * 5.5,
        class: 'graph-label',
      });
      lines.forEach((line, i) => {
        const span = svg('tspan', { x: pos.x + size + 6, dy: i ? 11 : 0 });
        span.textContent = line;
        label.append(span);
      });
      group.append(circle, label);
      const nodeTitle = svg('title', {});
      nodeTitle.textContent = id + ' — ' + skill.pt;
      group.append(nodeTitle);
      const activate = () => onOpenCard?.(id);
      group.addEventListener('click', activate);
      group.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activate();
        }
      });
      group.addEventListener('mouseenter', () => highlight(id, true));
      group.addEventListener('mouseleave', () => highlight(id, false));
      nodeEls[id] = group;
      nodeGroup.append(group);
    }

    svgRoot.append(defs, colGroup, edgeGroup, nodeGroup);
    $('graph-canvas').append(svgRoot);

    const legend = $('graph-legend');
    for (const info of Object.values(EDGE)) {
      const item = el('span', 'legend-item');
      const dot = el('i');
      dot.style.background = info.color;
      item.append(dot, document.createTextNode(info.label));
      legend.append(item);
    }
    const twoWayItem = el('span', 'legend-item');
    const twoWayDot = el('i');
    twoWayDot.style.background =
      `linear-gradient(90deg, ${EDGE.invoca.color} 0 50%, ${EDGE.exige.color} 50% 100%)`;
    twoWayItem.append(twoWayDot, document.createTextNode('duas cores: duas direções'));
    legend.append(twoWayItem);

    const filters = $('graph-filters');
    for (const block of BLOCOS) {
      const button = el('button', 'filter-chip', block.icone + ' ' + block.nome);
      button.type = 'button';
      button.style.setProperty('--c', block.cor);
      button.addEventListener('click', () => {
        filter = filter === block.id ? null : block.id;
        for (const chip of filters.children) chip.classList.toggle('on', chip === button && Boolean(filter));
        applyFilter();
      });
      filters.append(button);
    }

    const journey = $('graph-journey');
    const steps = [
      ['poteto-mode', 'escolhe o playbook'],
      ['architect', 'desenha o formato'],
      ['tdd', 'prova com teste'],
      ['blast-radius', 'vê o que quebra'],
      ['unslop', 'limpa o texto'],
    ];
    steps.forEach(([id, note], index) => {
      const step = el('div', 'journey-step');
      step.append(linkButton(id), el('small', null, note));
      journey.append(step);
      if (index < steps.length - 1) journey.append(el('span', 'journey-arrow', '→'));
    });

    const typedPairs = pairs.filter((pair) => pair.tipadas.length).length;
    $('graph-summary').textContent =
      `${RESUMO.total} skills · ${RESUMO.sim} funcionam · ${RESUMO.parcial} funcionam em parte · ${RESUMO.nao} não funciona · ${edges.length} interações tipadas (${typedPairs} pares) de ${pairs.length} relações`;
    built = true;

    let pinnedHighlight = null;

    function applyPinnedHighlight() {
      if (!pinnedHighlight) {
        for (const path of edgeGroup.children) path.classList.remove('hot', 'dim');
        for (const node of Object.values(nodeEls)) node.classList.remove('hot', 'dim');
        return;
      }
      const { ids, pairs: routePairs } = pinnedHighlight;
      for (const path of edgeGroup.children) {
        const pairMatch = routePairs.some(
          ([a, b]) =>
            (path.dataset.from === a && path.dataset.to === b) ||
            (path.dataset.from === b && path.dataset.to === a)
        );
        const nodeTouch = !routePairs.length && (ids.has(path.dataset.from) || ids.has(path.dataset.to));
        const hot = pairMatch || nodeTouch;
        path.classList.toggle('hot', hot);
        path.classList.toggle('dim', !hot);
      }
      for (const [other, node] of Object.entries(nodeEls)) {
        const hot = ids.has(other);
        node.classList.toggle('hot', hot);
        node.classList.toggle('dim', !hot);
      }
    }

    function clearPinnedHighlight() {
      pinnedHighlight = null;
      applyPinnedHighlight();
      const clearBtn = $('relate-clear');
      if (clearBtn) clearBtn.hidden = true;
    }

    function setPinnedHighlight(nodeIds, routePairs = []) {
      const ids = new Set(nodeIds || []);
      if (!ids.size) {
        clearPinnedHighlight();
        return;
      }
      pinnedHighlight = { ids, pairs: routePairs };
      applyPinnedHighlight();
      const clearBtn = $('relate-clear');
      if (clearBtn) clearBtn.hidden = false;
    }

    highlightGraphSkills = (ids, routePairs = []) => setPinnedHighlight(ids, routePairs);

    function highlight(id, on) {
      if (!on && pinnedHighlight) {
        applyPinnedHighlight();
        return;
      }
      for (const path of edgeGroup.children) {
        const touches = path.dataset.from === id || path.dataset.to === id;
        path.classList.toggle('hot', on && touches);
        path.classList.toggle('dim', on && !touches);
      }
      for (const [other, node] of Object.entries(nodeEls)) {
        node.classList.remove('hot');
        node.classList.toggle(
          'dim',
          on && other !== id && !pairs.some((e) => (e.de === id && e.para === other) || (e.para === id && e.de === other))
        );
      }
    }

    function applyFilter() {
      for (const [id, node] of Object.entries(nodeEls)) {
        node.classList.toggle('hidden-node', Boolean(filter && SKILLS[id].cluster !== filter));
      }
      for (const path of edgeGroup.children) {
        const visible =
          !filter ||
          (SKILLS[path.dataset.from].cluster === filter && SKILLS[path.dataset.to].cluster === filter);
        path.classList.toggle('hidden-node', !visible);
      }
    }

    setupRelateLab({ setPinnedHighlight, clearPinnedHighlight, onOpenCard });
  }

  function setupRelateLab({ setPinnedHighlight, clearPinnedHighlight, onOpenCard: selectCard }) {
    const relateToggle = $('relate-toggle');
    const relateLabEl = $('relate-lab');
    const relateStatus = $('relate-status');
    const relateFrom = $('relate-from');
    const relateTo = $('relate-to');
    const relateRouteBtn = $('relate-route');
    const relateSearch = $('relate-search');
    const relateSearchBtn = $('relate-search-btn');
    const relatePresets = $('relate-presets');
    const relateCypher = $('relate-cypher');
    const relateRunBtn = $('relate-run');
    const relateOutput = $('relate-output');
    const relateClearBtn = $('relate-clear');

    let instance = null;
    let loading = null;

    if (relateFrom && relateTo) {
      for (const id of Object.keys(SKILLS).sort()) {
        const optA = el('option', null, id);
        optA.value = id;
        const optB = el('option', null, id);
        optB.value = id;
        relateFrom.append(optA);
        relateTo.append(optB);
      }
      if (SKILLS['poteto-mode']) relateFrom.value = 'poteto-mode';
      if (SKILLS.why) relateTo.value = 'why';
    }

    function showError(err, prefix = 'Erro no Relate WASM: ') {
      if (!relateOutput) return;
      relateOutput.replaceChildren(el('p', 'relate-error', prefix + (err?.message || String(err))));
    }

    function skillChipButton(id) {
      const btn = el('button', 'relate-skill-chip', id);
      btn.type = 'button';
      btn.title = SKILLS[id]?.pt || id;
      btn.addEventListener('click', () => selectCard?.(id));
      return btn;
    }

    function renderTable(columns, rows, elapsedMs, emptyMsg = 'Nenhum resultado.') {
      relateOutput.replaceChildren();
      relateOutput.append(el('div', 'relate-meta', `${rows.length} linha(s) · ${elapsedMs} ms`));
      if (!rows.length) {
        relateOutput.append(el('p', 'relate-empty', emptyMsg));
        return;
      }
      const table = el('table', 'relate-table');
      const thead = el('thead');
      const headRow = el('tr');
      for (const col of columns) headRow.append(el('th', null, col));
      thead.append(headRow);
      const tbody = el('tbody');
      for (const row of rows) {
        const tr = el('tr');
        for (const col of columns) {
          const td = el('td');
          const val = row[col];
          if (typeof val === 'string' && SKILLS[val]) {
            td.append(skillChipButton(val));
          } else if (Array.isArray(val)) {
            if (!val.length) td.textContent = '—';
            else {
              val.forEach((item, idx) => {
                if (idx > 0) td.append(document.createTextNode(', '));
                if (typeof item === 'string' && SKILLS[item]) td.append(skillChipButton(item));
                else td.append(document.createTextNode(String(item)));
              });
            }
          } else {
            td.textContent = val == null ? '—' : String(val);
          }
          tr.append(td);
        }
        tbody.append(tr);
      }
      table.append(thead, tbody);
      relateOutput.append(table);
    }

    async function ensureLab() {
      if (instance) return instance;
      if (!loading) {
        if (relateStatus) relateStatus.textContent = 'Carregando Relate WASM e indexando 60 skills…';
        loading = import('./relate-lab.js')
          .then((mod) => mod.initRelateLab())
          .then((lab) => {
            instance = lab;
            if (relateStatus) {
              relateStatus.textContent =
                `Relate WASM pronto em ${lab.initMs} ms · ${lab.counts.skills} skills · ${lab.counts.blocos} bairros · ${lab.counts.playbooks} playbooks · ${lab.counts.arestas} arestas`;
            }
            if (relatePresets && !relatePresets.children.length) {
              for (const preset of lab.presets) {
                const btn = el('button', 'relate-preset', preset.label);
                btn.type = 'button';
                btn.addEventListener('click', () => {
                  if (relateCypher) relateCypher.value = preset.cypher;
                  executeCypher(preset.cypher);
                });
                relatePresets.append(btn);
              }
              if (relateCypher && !relateCypher.value) relateCypher.value = lab.presets[0].cypher;
            }
            return lab;
          })
          .catch((err) => {
            loading = null;
            if (relateStatus) relateStatus.textContent = 'Erro ao iniciar Relate WASM: ' + err.message;
            throw err;
          });
      }
      return loading;
    }

    let requestSeq = 0;

    async function executeRoute() {
      const seq = ++requestSeq;
      const fromId = relateFrom?.value;
      const toId = relateTo?.value;
      try {
        const lab = await ensureLab();
        if (seq !== requestSeq) return;
        const res = lab.findRoute(fromId, toId);
        relateOutput.replaceChildren();
        if (res.error) {
          relateOutput.append(el('p', 'relate-error', res.error));
          return;
        }
        if (!res.found) {
          clearPinnedHighlight();
          relateOutput.append(
            el('p', 'relate-empty', `Sem caminho conectado entre ${fromId} e ${toId} (${res.elapsedMs} ms).`)
          );
          return;
        }
        const modeLabel = res.directed ? 'caminho direcionado' : 'caminho não-direcionado';
        relateOutput.append(el('div', 'relate-meta', `${res.hops} salto(s) · ${modeLabel} · ${res.elapsedMs} ms`));
        const strip = el('div', 'relate-route-pills');
        const routePairs = [];
        res.path.forEach((id, i) => {
          strip.append(skillChipButton(id));
          if (i < res.path.length - 1) {
            routePairs.push([id, res.path[i + 1]]);
            strip.append(el('span', 'relate-edge-badge', `—[${res.types[i] || 'REL'}]→`));
          }
        });
        relateOutput.append(strip);
        setPinnedHighlight(res.path, routePairs);
      } catch (err) {
        if (seq === requestSeq) showError(err);
      }
    }

    async function executeSearch() {
      const seq = ++requestSeq;
      const term = relateSearch?.value || '';
      try {
        const lab = await ensureLab();
        if (seq !== requestSeq) return;
        const res = lab.searchSkills(term);
        if (res.error) {
          relateOutput.replaceChildren(el('p', 'relate-error', res.error));
          return;
        }
        renderTable(
          ['id', 'cluster', 'funciona', 'score', 'deps', 'pt'],
          res.rows,
          res.elapsedMs,
          'Nenhuma skill encontrada para essa busca.'
        );
        if (res.fallback) {
          relateOutput.prepend(
            el(
              'p',
              'relate-meta',
              `Busca literal de reserva (full-text falhou: ${res.fallbackReason || 'consulta inválida'}).`
            )
          );
        }
        setPinnedHighlight(res.highlightIds);
      } catch (err) {
        if (seq === requestSeq) showError(err);
      }
    }

    async function executeCypher(sql) {
      const query = (sql ?? relateCypher?.value ?? '').trim();
      if (!query) return;
      const seq = ++requestSeq;
      try {
        const lab = await ensureLab();
        if (seq !== requestSeq) return;
        const res = lab.runCypher(query);
        if (res.error) {
          relateOutput.replaceChildren(el('p', 'relate-error', res.error));
          return;
        }
        renderTable(res.columns, res.rows, res.elapsedMs);
        if (res.highlightIds.length) setPinnedHighlight(res.highlightIds);
        else clearPinnedHighlight();
      } catch (err) {
        if (seq === requestSeq) showError(err);
      }
    }

    relateClearBtn?.addEventListener('click', clearPinnedHighlight);
    relateRouteBtn?.addEventListener('click', executeRoute);
    relateSearchBtn?.addEventListener('click', executeSearch);
    relateSearch?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        executeSearch();
      }
    });
    relateRunBtn?.addEventListener('click', () => executeCypher());
    relateCypher?.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        executeCypher();
      }
    });
    relateToggle?.addEventListener('click', () => {
      const opening = relateLabEl.hidden;
      relateLabEl.hidden = !opening;
      relateToggle.setAttribute('aria-expanded', String(opening));
      if (opening) ensureLab().catch((err) => showError(err));
    });
  }

  closeBtn?.addEventListener('click', () => onClose?.());

  return {
    open(focusId) {
      if (!built) build();
      root.hidden = false;
      toggleBtn?.setAttribute('aria-expanded', 'true');
      if (focusId) {
        const node = [...root.querySelectorAll('[data-id]')].find((el) => el.dataset.id === focusId);
        if (node) {
          clearTimeout(pulseTimer);
          node.classList.add('pulse');
          pulseTimer = setTimeout(() => node.classList.remove('pulse'), 2400);
        }
      }
    },
    openHighlight(ids) {
      const list = Array.isArray(ids) ? ids.filter(Boolean) : [];
      if (!this.isOpen()) this.open(list[0]);
      if (list.length) highlightGraphSkills?.(list, []);
    },
    close() {
      root.hidden = true;
      toggleBtn?.setAttribute('aria-expanded', 'false');
    },
    isOpen: () => !root.hidden,
  };
}
