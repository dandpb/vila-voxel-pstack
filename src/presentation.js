import * as THREE from 'three';
import {SKILLS, BLOCOS, ARESTAS, PLAYBOOKS, RESUMO} from './data/skills.js';
import {exemplosDe} from './data/exemplos.js';
import {videoDe, DECISION_VIDEO} from './data/videos.js';

const EDGE = {
  invoca: {color: '#ffd27a', label: 'invoca'},
  alimenta: {color: '#7fd6c1', label: 'alimenta'},
  exige: {color: '#f08a6b', label: 'exige'},
  substitui: {color: '#b9a4f5', label: 'substitui'},
  outra: {color: '#9aa39a', label: 'outra relação'}
};
const STATUS = {
  sim: {label: 'Funciona no MiniMax Code', cls: 'ok'},
  parcial: {label: 'Funciona em parte', cls: 'warn'},
  nao: {label: 'Não funciona aqui', cls: 'bad'}
};
const SVG_NS = 'http://www.w3.org/2000/svg';
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};
const svg = (tag, attrs = {}) => {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
};
const short = (id, max = 18) => id.length > max ? id.slice(0, max - 1) + '…' : id;
// Um elemento só conta como visível se não estiver escondido por atributo, display ou visibility.
// Devolve o estilo já calculado, para quem também precisar da opacidade sem pagar duas leituras.
const visibleStyle = node => {
  if (!node || node.hidden) return null;
  const style = getComputedStyle(node);
  return style.display === 'none' || style.visibility === 'hidden' ? null : style;
};
// Quebra um id longo nos hífens em vez de cortar com reticências: cortar esconde justamente
// a parte que diferencia uma skill da outra.
function splitId(id, max) {
  if (id.length <= max) return [id];
  const lines = [];
  let line = '';
  for (const part of id.split('-')) {
    const test = line ? line + '-' + part : part;
    if (line && test.length > max) { lines.push(line); line = part; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export function createPresentation({world, actions}) {
  const {setMode, toast, enterRoom} = actions;
  const sites = world.skillSites || [];
  const siteById = Object.fromEntries(sites.map(s => [s.id, s]));
  const blockById = Object.fromEntries(BLOCOS.map(b => [b.id, b]));
  const poiById = Object.fromEntries((world.pois || []).map(p => [p.id, p]));
  const edges = ARESTAS.filter(e => siteById[e.de] && siteById[e.para]);
  const degree = {};
  for (const edge of edges) {
    degree[edge.de] = (degree[edge.de] || 0) + 1;
    degree[edge.para] = (degree[edge.para] || 0) + 1;
  }
  const edgeBetween = (a, b) => edges.find(e => (e.de === a && e.para === b) || (e.de === b && e.para === a));

  const $ = id => document.getElementById(id);
  const labelLayer = $('labels'), cardPanel = $('card-panel'), listPanel = $('skills-panel'), graph = $('graph'), decisionPanel = $('decision-panel');
  let current = null, graphBuilt = false, filter = null, highlightGraphSkills = null, decisionUI = null, decisionLoading = null;
  const projected = new THREE.Vector3(), anchor = new THREE.Vector3();
  // Um rótulo só aparece se o ponto que ele marca estiver à vista: o prédio que ficou atrás de
  // outro não pode escrever por cima da fachada alheia.
  const boxes = sites.map(site => ({site, minX: site.x - 2, maxX: site.x + 2, minZ: site.z - 2, maxZ: site.z + 2, top: site.h}));
  function hiddenBy(from, to, own) {
    for (const box of boxes) {
      if (box.site === own) continue;
      let t0 = 0, t1 = 1, hit = true;
      for (const [o, d, min, max] of [[from.x, to.x - from.x, box.minX, box.maxX], [from.y, to.y - from.y, 0, box.top], [from.z, to.z - from.z, box.minZ, box.maxZ]]) {
        if (Math.abs(d) < 1e-6) { if (o < min || o > max) { hit = false; break; } continue; }
        const a = (min - o) / d, b = (max - o) / d;
        t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
        if (t0 > t1) { hit = false; break; }
      }
      if (hit) return true;
    }
    return false;
  }

  // Rótulos flutuando sobre cada prédio
  const labels = sites.map(site => {
    const node = el('button', 'site-label ' + site.funciona, site.id);
    node.type = 'button';
    node.style.setProperty('--c', site.color);
    node.title = SKILLS[site.id]?.pt || site.id;
    node.addEventListener('click', () => openCard(site.id));
    labelLayer.append(node);
    return {site, node, width: site.id.length * 6.2 + 34, position: new THREE.Vector3(site.x, site.h, site.z)};
  });

  function statusBadge(skill) {
    const info = STATUS[skill.funciona] || STATUS.sim;
    return el('span', 'badge ' + info.cls, info.label);
  }

  function chip(text, cls) {
    const node = el('span', 'chip' + (cls ? ' ' + cls : ''), text);
    return node;
  }

  function linkButton(id) {
    const skill = SKILLS[id];
    const button = el('button', 'link-skill ' + (skill?.funciona || 'sim'), id);
    button.type = 'button';
    button.style.setProperty('--c', siteById[id]?.color || '#e0a33e');
    button.title = skill?.pt || id;
    button.addEventListener('click', () => openCard(id));
    return button;
  }

  function buildDiagram(skill) {
    const W = 300, H = 176, root = svg('svg', {viewBox: '0 0 ' + W + ' ' + H, class: 'mini-graph', role: 'img'});
    const rootTitle = svg('title', {});
    rootTitle.textContent = 'Quem chama e quem é chamado por ' + skill.id;
    root.append(rootTitle);
    const incoming = (skill.chamado_por || []).slice(0, 4);
    const outgoing = (skill.chama || []).slice(0, 4);
    if (!incoming.length && !outgoing.length) {
      const text = svg('text', {x: W / 2, y: H / 2, 'text-anchor': 'middle', class: 'mini-empty'});
      text.textContent = 'Sem conexões registradas com outras skills.';
      root.append(text);
      return root;
    }
    const column = (ids, x) => ids.map((id, i) => ({id, x, y: H / 2 + (i - (ids.length - 1) / 2) * 36}));
    const left = column(incoming, 62), right = column(outgoing, W - 62);
    const center = {x: W / 2, y: H / 2};
    const draw = (from, to, edge) => {
      const info = EDGE[edge?.tipo] || EDGE.outra;
      const path = svg('path', {
        d: 'M' + from.x + ' ' + from.y + ' C' + ((from.x + to.x) / 2) + ' ' + from.y + ' ' + ((from.x + to.x) / 2) + ' ' + to.y + ' ' + to.x + ' ' + to.y,
        class: 'mini-edge', stroke: info.color
      });
      root.append(path);
    };
    for (const node of left) draw({x: node.x + 34, y: node.y}, {x: center.x - 40, y: center.y}, edgeBetween(node.id, skill.id));
    for (const node of right) draw({x: center.x + 40, y: center.y}, {x: node.x - 34, y: node.y}, edgeBetween(skill.id, node.id));
    const box = (node, isCenter) => {
      const group = svg('g', {class: 'mini-node' + (isCenter ? ' center' : '')});
      const width = isCenter ? 84 : 68, height = isCenter ? 30 : 22;
      const rect = svg('rect', {x: node.x - width / 2, y: node.y - height / 2, width, height, rx: 6});
      if (isCenter) rect.setAttribute('fill', siteById[skill.id]?.color || '#e0a33e');
      const text = svg('text', {x: node.x, y: node.y + 3, 'text-anchor': 'middle'});
      text.textContent = short(node.id, isCenter ? 14 : 11);
      group.append(rect, text);
      if (!isCenter) {
        group.style.cursor = 'pointer';
        group.addEventListener('click', () => openCard(node.id));
        const nodeTitle = svg('title', {});
        nodeTitle.textContent = node.id;
        group.append(nodeTitle);
      }
      root.append(group);
    };
    for (const node of left) box(node, false);
    for (const node of right) box(node, false);
    box({id: skill.id, ...center}, true);
    return root;
  }

  function openCard(id) {
    const skill = SKILLS[id];
    if (!skill) return;
    current = id;
    // Um painel por vez: o cartão não pode ficar por cima do mapa, da lista ou do grafo.
    closeList();
    closeGraph();
    closeDecision();
    if (actions.closePanels) actions.closePanels();
    const block = blockById[skill.cluster];
    cardPanel.replaceChildren();
    const head = el('div', 'panel-head');
    const close = el('button', 'close-panel', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Fechar cartão');
    close.addEventListener('click', () => { cardPanel.hidden = true; current = null; });
    head.append(el('h2', null, skill.id), close);

    const meta = el('div', 'card-meta');
    const blockChip = el('span', 'chip block', (block?.icone || '') + ' ' + (block?.nome || 'Sem bairro'));
    blockChip.style.setProperty('--c', block?.cor || '#e0a33e');
    meta.append(blockChip, statusBadge(skill));

    const body = el('div', 'card-body');
    body.append(el('p', 'card-pt', skill.pt));

    if (skill.gatilho?.length) {
      const section = el('section', 'card-section');
      section.append(el('h3', null, 'Quando usar'));
      const list = el('div', 'chips');
      for (const trigger of skill.gatilho) list.append(chip(trigger, 'trigger'));
      section.append(list);
      body.append(section);
    }

    if (skill.funciona !== 'sim') {
      const warn = el('section', 'card-section warn');
      warn.append(el('h3', null, skill.funciona === 'nao' ? 'Por que não funciona aqui' : 'O que não se aplica no MiniMax Code'));
      if (skill.motivo) warn.append(el('p', null, skill.motivo));
      if (skill.cursor_only?.length) {
        const list = el('ul', 'cursor-only');
        for (const item of skill.cursor_only) list.append(el('li', null, item));
        warn.append(list);
      }
      body.append(warn);
    }

    const exemplos = exemplosDe(id);
    if (exemplos.length) {
      const section = el('section', 'card-section');
      section.append(el('h3', null, 'Exemplos de uso'));
      const list = el('div', 'exemplos');
      exemplos.forEach((item, i) => {
        const box = el('article', 'exemplo');
        box.append(el('span', 'exemplo-num', String(i + 1)));
        const content = el('div', 'exemplo-body');
        content.append(el('strong', null, item.titulo));
        content.append(el('p', 'exemplo-contexto', item.contexto));
        const steps = el('ol', 'exemplo-passos');
        for (const passo of item.passos) steps.append(el('li', null, passo));
        content.append(steps);
        content.append(el('p', 'exemplo-resultado', item.resultado));
        box.append(content);
        list.append(box);
      });
      section.append(list);
      body.append(section);
    }

    const io = el('section', 'card-section');
    io.append(el('h3', null, 'Com quem conversa'));
    io.append(buildDiagram(skill));
    const columns = el('div', 'io-columns');
    const outCol = el('div', 'io');
    outCol.append(el('h4', null, 'Usa ou chama'));
    const outList = el('div', 'links');
    if (skill.chama?.length) for (const target of skill.chama) outList.append(linkButton(target));
    else outList.append(el('span', 'muted', 'nenhuma'));
    outCol.append(outList);
    const inCol = el('div', 'io');
    inCol.append(el('h4', null, 'É usada por'));
    const inList = el('div', 'links');
    if (skill.chamado_por?.length) for (const source of skill.chamado_por) inList.append(linkButton(source));
    else inList.append(el('span', 'muted', 'nenhuma'));
    inCol.append(inList);
    columns.append(outCol, inCol);
    io.append(columns);
    body.append(io);

    if (id === 'poteto-mode') {
      const section = el('section', 'card-section');
      section.append(el('h3', null, 'Os ' + PLAYBOOKS.length + ' playbooks do modo'));
      const list = el('div', 'playbooks');
      for (const playbook of PLAYBOOKS) {
        const item = el('div', 'playbook');
        item.append(el('strong', null, playbook.nome), el('span', null, playbook.pt));
        list.append(item);
      }
      section.append(list);
      body.append(section);
    }

    const foot = el('div', 'card-foot');
    const enter = el('button', 'primary', 'Entrar na casa');
    enter.type = 'button';
    enter.addEventListener('click', () => { if (enterRoom) enterRoom(id); });
    const skillVideo = videoDe(id);
    if (skillVideo) {
      const watchBtn = el('button', 'secondary');
      watchBtn.type = 'button';
      const ico = el('span', null, '▶');
      ico.setAttribute('aria-hidden', 'true');
      watchBtn.append(ico, document.createTextNode(' Assistir vídeo da skill'));
      watchBtn.addEventListener('click', () => openVideoModal(skillVideo));
      foot.append(enter, watchBtn);
    } else {
      foot.append(enter);
    }
    const go = el('button', 'secondary', 'Ir até o prédio');
    go.type = 'button';
    go.addEventListener('click', () => {
      const poi = poiById[id];
      if (!poi) return;
      setMode('walk', poi);
      toast(skill.id + ' · ' + (block?.nome || ''));
    });
    const graphButton = el('button', 'secondary', 'Ver no mapa de interações');
    graphButton.type = 'button';
    graphButton.addEventListener('click', () => { openGraph(id); });
    foot.append(go, graphButton);

    cardPanel.append(head, meta, body, foot);
    cardPanel.hidden = false;
    cardPanel.scrollTop = 0;
  }

  function buildList() {
    const search = $('skills-search'), list = $('skills-list');
    const render = () => {
      const term = (search.value || '').trim().toLowerCase();
      list.replaceChildren();
      for (const block of BLOCOS) {
        const matches = block.skills.filter(id => {
          const skill = SKILLS[id];
          return !term || id.includes(term) || (skill.pt || '').toLowerCase().includes(term);
        });
        if (!matches.length) continue;
        const group = el('div', 'group');
        const title = el('div', 'group-title', block.icone + ' ' + block.nome);
        title.style.setProperty('--c', block.cor);
        group.append(title, el('p', 'group-resumo', block.resumo));
        for (const id of matches) {
          const skill = SKILLS[id];
          const item = el('button', 'skill-row ' + skill.funciona);
          item.type = 'button';
          item.append(el('strong', null, id), el('small', null, skill.pt));
          item.addEventListener('click', () => {
            const poi = poiById[id];
            if (poi) setMode('walk', poi);
            openCard(id);
          });
          group.append(item);
        }
        list.append(group);
      }
      if (!list.children.length) list.append(el('p', 'muted', 'Nenhuma skill com esse termo.'));
    };
    search.addEventListener('input', render);
    render();
  }

  function buildGraph() {
    // Um bairro por coluna, as skills empilhadas dentro dela: os rótulos ficam legíveis
    // e as interações viram curvas entre as colunas.
    const colW = 200, W = BLOCOS.length * colW + 20, H = 540, headH = 54, rowH = 37;
    const maxRows = Math.max(...BLOCOS.map(block => block.skills.length));
    const root = svg('svg', {viewBox: '0 0 ' + W + ' ' + H, class: 'graph-svg'});
    const colGroup = svg('g', {class: 'graph-cols'});
    const positions = {};
    BLOCOS.forEach((block, index) => {
      const x0 = 10 + index * colW, count = block.skills.length;
      const top = headH + (maxRows - count) * rowH / 2;
      const panel = svg('rect', {x: x0 + 4, y: 8, width: colW - 8, height: H - 16, rx: 12, class: 'graph-col', fill: block.cor, stroke: block.cor});
      // O nome do bairro quebra em duas linhas para caber na coluna.
      let first = '', second = '';
      for (const word of block.nome.split(' ')) {
        if ((first + ' ' + word).trim().length <= 18) first = (first + ' ' + word).trim();
        else second = (second + ' ' + word).trim();
      }
      const head = svg('text', {x: x0 + 16, y: 28, class: 'graph-col-name', fill: block.cor});
      head.textContent = block.icone + ' ' + first;
      const head2 = svg('text', {x: x0 + 16, y: 41, class: 'graph-col-name', fill: block.cor});
      head2.textContent = second;
      const total = svg('text', {x: x0 + colW - 16, y: 28, 'text-anchor': 'end', class: 'graph-col-count'});
      total.textContent = String(count);
      colGroup.append(panel, head, head2, total);
      block.skills.forEach((id, j) => {
        positions[id] = {x: x0 + 40, y: top + j * rowH + rowH / 2, block};
      });
    });
    const edgeGroup = svg('g', {class: 'graph-edges'});
    const nodeGroup = svg('g', {class: 'graph-nodes'});
    const defs = svg('defs', {});
    const nodeEls = {};
    // O catálogo lista mais relações (chama/chamado_por) do que as arestas tipadas. O mapa
    // desenha todas: as tipadas com cor e as demais num cinza discreto, para não contradizer
    // o cartão, que mostra a lista completa.
    const pairs = [];
    const seen = new Map();
    for (const edge of edges) {
      const key = [edge.de, edge.para].sort().join('>');
      // Um par pode ter duas direções tipadas (A exige B e B invoca A). Desenha-se uma curva
      // por par, mas as duas direções ficam na dica, para não perder tipo nem nota.
      if (seen.has(key)) { pairs[seen.get(key)].tipadas.push(edge); continue; }
      seen.set(key, pairs.length);
      pairs.push({de: edge.de, para: edge.para, tipo: edge.tipo, nota: edge.nota, tipadas: [edge]});
    }
    for (const [id, skill] of Object.entries(SKILLS)) {
      for (const other of [...(skill.chama || []), ...(skill.chamado_por || [])]) {
        if (!positions[other] || other === id) continue;
        const key = [id, other].sort().join('>');
        if (seen.has(key)) continue;
        seen.set(key, pairs.length);
        pairs.push({de: id, para: other, tipo: null, nota: '', tipadas: []});
      }
    }
    for (const edge of pairs) {
      const a = positions[edge.de], b = positions[edge.para];
      if (!a || !b) continue;
      const info = EDGE[edge.tipo] || EDGE.outra;
      // Dentro do mesmo bairro a curva sai pela margem esquerda da coluna; entre bairros
      // ela atravessa o painel por trás dos rótulos.
      const sameBlock = a.block === b.block;
      const reach = Math.max(46, Math.abs(b.x - a.x) * .5);
      const d = sameBlock
        ? 'M' + a.x + ' ' + a.y + ' C' + (a.x - 34) + ' ' + a.y + ' ' + (b.x - 34) + ' ' + b.y + ' ' + b.x + ' ' + b.y
        : 'M' + a.x + ' ' + a.y + ' C' + (a.x + reach) + ' ' + a.y + ' ' + (b.x - reach) + ' ' + b.y + ' ' + b.x + ' ' + b.y;
      // Um par com duas direções tipadas (A exige B e B invoca A) não pode ter uma cor só:
      // a metade junto de cada ponta usa a cor da relação que sai dela, para a cor não
      // contradizer a dica.
      const byFrom = {};
      for (const typed of edge.tipadas) byFrom[typed.de] = typed;
      const twoWay = edge.tipadas.length > 1 && byFrom[edge.de] && byFrom[edge.para];
      let stroke = info.color;
      if (twoWay) {
        const id = 'graph-grad-' + pairs.indexOf(edge);
        const grad = svg('linearGradient', {id, gradientUnits: 'userSpaceOnUse', x1: a.x, y1: a.y, x2: b.x, y2: b.y});
        const first = EDGE[byFrom[edge.de].tipo]?.color || info.color;
        const second = EDGE[byFrom[edge.para].tipo]?.color || info.color;
        for (const [offset, color] of [[0, first], [.5, first], [.5, second], [1, second]]) {
          grad.append(svg('stop', {offset, 'stop-color': color}));
        }
        defs.append(grad);
        stroke = 'url(#' + id + ')';
      }
      const path = svg('path', {
        d,
        class: 'graph-edge ' + (edge.tipo || 'outra') + (twoWay ? ' two-way' : ''), stroke
      });
      path.dataset.from = edge.de; path.dataset.to = edge.para;
      const edgeTitle = svg('title', {});
      edgeTitle.textContent = edge.tipadas.length
        ? edge.tipadas.map(t => t.de + ' ' + (EDGE[t.tipo]?.label || 'outra relação') + ' ' + t.para + (t.nota ? ' — ' + t.nota : '')).join(' · ')
        : edge.de + ' outra relação ' + edge.para;
      path.append(edgeTitle);
      edgeGroup.append(path);
    }
    for (const [id, pos] of Object.entries(positions)) {
      const skill = SKILLS[id];
      const size = Math.min(15, 6 + (degree[id] || 0) * 1.1);
      const group = svg('g', {class: 'graph-node ' + skill.funciona, tabindex: '0', role: 'button'});
      group.dataset.id = id;
      const circle = svg('circle', {cx: pos.x, cy: pos.y, r: size, fill: pos.block.cor});
      const lines = splitId(id, 26);
      const label = svg('text', {x: pos.x + size + 6, y: pos.y + 3.5 - (lines.length - 1) * 5.5, class: 'graph-label'});
      lines.forEach((line, i) => {
        const span = svg('tspan', {x: pos.x + size + 6, dy: i ? 11 : 0});
        span.textContent = line;
        label.append(span);
      });
      group.append(circle, label);
      const nodeTitle = svg('title', {});
      nodeTitle.textContent = id + ' — ' + skill.pt;
      group.append(nodeTitle);
      const activate = () => { closeGraph(); openCard(id); };
      group.addEventListener('click', activate);
      group.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); activate(); } });
      group.addEventListener('mouseenter', () => highlight(id, true));
      group.addEventListener('mouseleave', () => highlight(id, false));
      nodeEls[id] = group;
      nodeGroup.append(group);
    }
    root.append(defs, colGroup, edgeGroup, nodeGroup);
    $('graph-canvas').append(root);

    const legend = $('graph-legend');
    for (const [type, info] of Object.entries(EDGE)) {
      const item = el('span', 'legend-item');
      const dot = el('i');
      dot.style.background = info.color;
      item.append(dot, document.createTextNode(info.label));
      legend.append(item);
    }
    const twoWayItem = el('span', 'legend-item');
    const twoWayDot = el('i');
    twoWayDot.style.background = 'linear-gradient(90deg, ' + (EDGE.invoca?.color || '#ffd27a') + ' 0 50%, ' + (EDGE.exige?.color || '#f08a6b') + ' 50% 100%)';
    twoWayItem.append(twoWayDot, document.createTextNode('duas cores: duas direções'));
    legend.append(twoWayItem);
    const filters = $('graph-filters');
    for (const block of BLOCOS) {
      const button = el('button', 'filter-chip', block.icone + ' ' + block.nome);
      button.type = 'button';
      button.style.setProperty('--c', block.cor);
      button.addEventListener('click', () => {
        filter = filter === block.id ? null : block.id;
        for (const chip of filters.children) chip.classList.toggle('on', chip === button && filter);
        applyFilter();
      });
      filters.append(button);
    }
    const journey = $('graph-journey');
    const steps = [
      ['poteto-mode', 'escolhe o playbook'], ['architect', 'desenha o formato'], ['tdd', 'prova com teste'],
      ['blast-radius', 'vê o que quebra'], ['unslop', 'limpa o texto']
    ];
    steps.forEach(([id, note], index) => {
      const step = el('div', 'journey-step');
      const button = linkButton(id);
      step.append(button, el('small', null, note));
      journey.append(step);
      if (index < steps.length - 1) journey.append(el('span', 'journey-arrow', '→'));
    });
    const summary = $('graph-summary');
    const typedPairs = pairs.filter(pair => pair.tipadas.length).length;
    summary.textContent = RESUMO.total + ' skills · ' + RESUMO.sim + ' funcionam · ' + RESUMO.parcial + ' funcionam em parte · ' + RESUMO.nao + ' não funciona · ' + edges.length + ' interações tipadas (' + typedPairs + ' pares) de ' + pairs.length + ' relações';
    graphBuilt = true;

    let pinnedHighlight = null;
    function applyPinnedHighlight() {
      if (!pinnedHighlight) {
        for (const path of edgeGroup.children) path.classList.remove('hot', 'dim');
        for (const node of Object.values(nodeEls)) node.classList.remove('hot', 'dim');
        return;
      }
      const {ids, pairs: routePairs} = pinnedHighlight;
      for (const path of edgeGroup.children) {
        const pairMatch = routePairs.some(
          ([a, b]) => (path.dataset.from === a && path.dataset.to === b) || (path.dataset.from === b && path.dataset.to === a)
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
    function setPinnedHighlight(nodeIds, routePairs = []) {
      const ids = new Set(nodeIds || []);
      if (!ids.size) {
        clearPinnedHighlight();
        return;
      }
      pinnedHighlight = {ids, pairs: routePairs};
      applyPinnedHighlight();
      const clearBtn = $('relate-clear');
      if (clearBtn) clearBtn.hidden = false;
    }
    function clearPinnedHighlight() {
      pinnedHighlight = null;
      applyPinnedHighlight();
      const clearBtn = $('relate-clear');
      if (clearBtn) clearBtn.hidden = true;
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
        node.classList.toggle('dim', on && other !== id && !pairs.some(e => (e.de === id && e.para === other) || (e.para === id && e.de === other)));
      }
    }
    function applyFilter() {
      for (const [id, node] of Object.entries(nodeEls)) {
        const visible = !filter || SKILLS[id].cluster === filter;
        node.classList.toggle('hidden-node', !visible);
      }
      for (const path of edgeGroup.children) {
        const visible = !filter || (SKILLS[path.dataset.from].cluster === filter && SKILLS[path.dataset.to].cluster === filter);
        path.classList.toggle('hidden-node', !visible);
      }
    }

    const relateToggle = $('relate-toggle'), relateLabEl = $('relate-lab'), relateStatus = $('relate-status');
    const relateFrom = $('relate-from'), relateTo = $('relate-to'), relateRouteBtn = $('relate-route');
    const relateSearch = $('relate-search'), relateSearchBtn = $('relate-search-btn');
    const relatePresets = $('relate-presets'), relateCypher = $('relate-cypher'), relateRunBtn = $('relate-run');
    const relateOutput = $('relate-output'), relateClearBtn = $('relate-clear');
    let relateLabInstance = null, relateLoading = null;

    if (relateFrom && relateTo) {
      const sortedIds = Object.keys(SKILLS).sort();
      for (const id of sortedIds) {
        const optA = el('option', null, id); optA.value = id;
        const optB = el('option', null, id); optB.value = id;
        relateFrom.append(optA);
        relateTo.append(optB);
      }
      if (SKILLS['poteto-mode']) relateFrom.value = 'poteto-mode';
      if (SKILLS.why) relateTo.value = 'why';
    }

    const skillChipButton = (id) => {
      const btn = el('button', 'relate-skill-chip', id);
      btn.type = 'button';
      btn.title = SKILLS[id]?.pt || id;
      btn.addEventListener('click', () => { closeGraph(); openCard(id); });
      return btn;
    };

    const renderRelateTable = (columns, rows, elapsedMs, emptyMsg = 'Nenhum resultado.') => {
      relateOutput.replaceChildren();
      relateOutput.append(el('div', 'relate-meta', rows.length + ' linha(s) · ' + elapsedMs + ' ms'));
      if (!rows.length) {
        relateOutput.append(el('p', 'relate-empty', emptyMsg));
        return;
      }
      const table = el('table', 'relate-table');
      const thead = el('thead'), headRow = el('tr');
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
            else val.forEach((item, idx) => {
              if (idx > 0) td.append(document.createTextNode(', '));
              if (typeof item === 'string' && SKILLS[item]) td.append(skillChipButton(item));
              else td.append(document.createTextNode(String(item)));
            });
          } else {
            td.textContent = val == null ? '—' : String(val);
          }
          tr.append(td);
        }
        tbody.append(tr);
      }
      table.append(thead, tbody);
      relateOutput.append(table);
    };

    const ensureRelateLab = async () => {
      if (relateLabInstance) return relateLabInstance;
      if (!relateLoading) {
        if (relateStatus) relateStatus.textContent = 'Carregando Relate WASM e indexando 60 skills…';
        relateLoading = import('./relate-lab.js')
          .then(mod => mod.initRelateLab())
          .then(lab => {
            relateLabInstance = lab;
            if (relateStatus) {
              relateStatus.textContent =
                'Relate WASM pronto em ' + lab.initMs + ' ms · ' +
                lab.counts.skills + ' skills · ' + lab.counts.blocos + ' bairros · ' +
                lab.counts.playbooks + ' playbooks · ' + lab.counts.arestas + ' arestas';
            }
            if (relatePresets && !relatePresets.children.length) {
              for (const preset of lab.presets) {
                const btn = el('button', 'relate-preset', preset.label);
                btn.type = 'button';
                btn.addEventListener('click', () => {
                  if (relateCypher) relateCypher.value = preset.cypher;
                  executeCypherQuery(preset.cypher);
                });
                relatePresets.append(btn);
              }
              if (relateCypher && !relateCypher.value) relateCypher.value = lab.presets[0].cypher;
            }
            return lab;
          })
          .catch(err => {
            relateLoading = null;
            if (relateStatus) relateStatus.textContent = 'Erro ao iniciar Relate WASM: ' + err.message;
            throw err;
          });
      }
      return relateLoading;
    };

    const executeRouteQuery = async () => {
      const lab = await ensureRelateLab();
      const res = lab.findRoute(relateFrom?.value, relateTo?.value);
      relateOutput.replaceChildren();
      if (res.error) {
        relateOutput.append(el('p', 'relate-error', res.error));
        return;
      }
      if (!res.found) {
        clearPinnedHighlight();
        relateOutput.append(el('p', 'relate-empty', 'Sem caminho conectado entre ' + relateFrom.value + ' e ' + relateTo.value + ' (' + res.elapsedMs + ' ms).'));
        return;
      }
      const modeLabel = res.directed ? 'caminho direcionado' : 'caminho não-direcionado';
      relateOutput.append(el('div', 'relate-meta', res.hops + ' salto(s) · ' + modeLabel + ' · ' + res.elapsedMs + ' ms'));
      const strip = el('div', 'relate-route-pills');
      const routePairs = [];
      res.path.forEach((id, i) => {
        strip.append(skillChipButton(id));
        if (i < res.path.length - 1) {
          routePairs.push([id, res.path[i + 1]]);
          strip.append(el('span', 'relate-edge-badge', '—[' + (res.types[i] || 'REL') + ']→'));
        }
      });
      relateOutput.append(strip);
      setPinnedHighlight(res.path, routePairs);
    };

    const executeSearchQuery = async () => {
      const lab = await ensureRelateLab();
      const res = lab.searchSkills(relateSearch?.value || '');
      if (res.error) {
        relateOutput.replaceChildren(el('p', 'relate-error', res.error));
        return;
      }
      renderRelateTable(['id', 'cluster', 'funciona', 'score', 'deps', 'pt'], res.rows, res.elapsedMs, 'Nenhuma skill encontrada para essa busca.');
      setPinnedHighlight(res.highlightIds);
    };

    const executeCypherQuery = async (sql) => {
      const lab = await ensureRelateLab();
      const query = (sql ?? relateCypher?.value ?? '').trim();
      if (!query) return;
      const res = lab.runCypher(query);
      if (res.error) {
        relateOutput.replaceChildren(el('p', 'relate-error', res.error));
        return;
      }
      renderRelateTable(res.columns, res.rows, res.elapsedMs);
      if (res.highlightIds.length) setPinnedHighlight(res.highlightIds);
      else clearPinnedHighlight();
    };

    relateClearBtn?.addEventListener('click', clearPinnedHighlight);
    relateRouteBtn?.addEventListener('click', executeRouteQuery);
    relateSearchBtn?.addEventListener('click', executeSearchQuery);
    relateSearch?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); executeSearchQuery(); } });
    relateRunBtn?.addEventListener('click', () => executeCypherQuery());
    relateCypher?.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); executeCypherQuery(); } });
    relateToggle?.addEventListener('click', () => {
      const opening = relateLabEl.hidden;
      relateLabEl.hidden = !opening;
      relateToggle.setAttribute('aria-expanded', String(opening));
      if (opening) ensureRelateLab();
    });
  }

  function openGraph(focusId) {
    if (!graphBuilt) buildGraph();
    closeList();
    closeCard();
    closeDecision();
    actions.closePanels?.();
    graph.hidden = false;
    $('graph-toggle')?.setAttribute('aria-expanded', 'true');
    // O aviso flutuante cairia por cima do cabeçalho e dos filtros do mapa.
    actions.hideToast?.();
    if (focusId) {
      const node = graph.querySelector('[data-id="' + focusId + '"]');
      if (node) { node.classList.add('pulse'); setTimeout(() => node.classList.remove('pulse'), 2400); }
    }
  }
  function closeGraph() {
    graph.hidden = true;
    $('graph-toggle')?.setAttribute('aria-expanded', 'false');
  }
  function goToSkill(id) {
    const poi = poiById[id];
    const skill = SKILLS[id];
    if (!poi || !skill) return;
    const block = blockById[skill.cluster];
    setMode('walk', poi);
    toast(skill.id + ' · ' + (block?.nome || ''));
  }
  function openGraphWithHighlight(ids) {
    const list = Array.isArray(ids) ? ids.filter(Boolean) : [];
    openGraph(list[0]);
    if (list.length) highlightGraphSkills?.(list, []);
  }
  async function ensureDecisionUI() {
    if (decisionUI) return decisionUI;
    if (!decisionLoading) {
      decisionLoading = import('./decision-ui.js')
        .then(mod => {
          decisionUI = mod.initDecisionUI({
            root: decisionPanel,
            actions: {
              openCard,
              goToSkill,
              openGraphWithHighlight,
              closeDecision,
              captureSceneSnapshot: actions.captureSceneSnapshot,
              toast,
            },
          });
          return decisionUI;
        })
        .catch(err => {
          decisionLoading = null;
          toast('Erro ao carregar módulo Gemini Decision: ' + err.message);
          throw err;
        });
    }
    return decisionLoading;
  }
  function openDecision(initialTab = null) {
    if (!decisionPanel) return;
    closeList();
    closeCard();
    closeGraph();
    actions.closePanels?.();
    actions.hideToast?.();
    decisionPanel.hidden = false;
    $('decision-toggle')?.setAttribute('aria-expanded', 'true');
    ensureDecisionUI().then(ui => {
      if (initialTab) ui.setTab?.(initialTab);
      ui.refreshStatus?.();
    });
  }
  function closeDecision() {
    if (!decisionPanel) return;
    decisionPanel.hidden = true;
    $('decision-toggle')?.setAttribute('aria-expanded', 'false');
  }

  buildList();
  $('skills-toggle').addEventListener('click', () => {
    const open = listPanel.hidden;
    if (open) {
      closeCard();
      closeGraph();
      closeDecision();
      actions.closePanels?.();
    }
    listPanel.hidden = !open;
    $('skills-toggle').setAttribute('aria-expanded', String(open));
    if (open) { actions.hideToast?.(); $('skills-search').focus(); }
  });
  $('skills-close').addEventListener('click', closeList);
  $('graph-toggle').addEventListener('click', () => { graph.hidden ? openGraph(current) : closeGraph(); });
  $('decision-toggle')?.addEventListener('click', () => { decisionPanel?.hidden ? openDecision() : closeDecision(); });
  $('decision-close')?.addEventListener('click', closeDecision);
  $('decision-video-open')?.addEventListener('click', () => openVideoModal(DECISION_VIDEO));
  decisionPanel?.addEventListener('click', event => { if (event.target === decisionPanel) closeDecision(); });
  $('graph-decision-open')?.addEventListener('click', () => openDecision('router'));
  const videoModal = $('video-modal'), video = $('tour-video'), videoTitle = $('video-title'), videoNote = $('video-note');
  const TOUR_VIDEO = {
    src: './passeio.webm',
    title: 'O passeio pela vila',
    note: 'Gravação da própria vila: o passeio guiado com os rótulos dos prédios. Na página você também vê o cartão de cada skill e o mapa de interações.',
    aspect: '16/9',
  };
  let onVideoClose = null, lastVideoFocus = null;
  function openVideoModal(cfg = TOUR_VIDEO, {onClose = null} = {}) {
    onVideoClose = onClose;
    lastVideoFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const targetSrc = cfg.src || TOUR_VIDEO.src;
    const sameSrc = video.getAttribute('src') === targetSrc;
    if (cfg.poster) video.setAttribute('poster', cfg.poster);
    else video.removeAttribute('poster');
    if (!sameSrc || video.error) {
      video.setAttribute('src', targetSrc);
      video.load();
    } else if (video.readyState > 0) {
      video.currentTime = 0;
    }
    if (videoTitle) videoTitle.textContent = cfg.title || TOUR_VIDEO.title;
    if (videoNote) videoNote.textContent = cfg.note || TOUR_VIDEO.note;
    videoModal.classList.toggle('portrait', cfg.aspect === '9/16');
    videoModal.hidden = false;
    $('video-close')?.focus();
    video.play().catch(() => {});
  }
  function closeVideoModal() {
    video.pause();
    videoModal.hidden = true;
    const cb = onVideoClose;
    const restore = lastVideoFocus;
    onVideoClose = null;
    lastVideoFocus = null;
    if (restore?.isConnected) restore.focus();
    if (cb) cb();
  }
  function trapVideoFocus(e) {
    if (!videoModal.contains(document.activeElement)) {
      e.preventDefault();
      $('video-close')?.focus();
    }
  }
  videoModal.querySelector('[data-focus-sentinel="start"]')?.addEventListener('focus', () => {
    if (!videoModal.hidden) video.focus();
  });
  videoModal.querySelector('[data-focus-sentinel="end"]')?.addEventListener('focus', () => {
    if (!videoModal.hidden) $('video-close')?.focus();
  });
  $('video-open').addEventListener('click', () => openVideoModal(TOUR_VIDEO));
  $('video-close').addEventListener('click', closeVideoModal);
  videoModal.addEventListener('click', event => { if (event.target === videoModal) closeVideoModal(); });
  video.addEventListener('error', () => {
    if (!videoModal.hidden && videoNote) videoNote.textContent = 'Não foi possível carregar este vídeo. Verifique sua conexão ou tente novamente.';
  });
  $('graph-close').addEventListener('click', closeGraph);
  $('location-chip').addEventListener('click', () => {
    const nearest = nearestPoi();
    if (nearest) openCard(nearest);
  });
  // A tecla E entra na casa mais próxima: quem trata isso é o main.js.

  let lastPlayer = null;
  function nearestPoi() {
    const source = lastPlayer;
    if (!source) return null;
    let best = null, distance = Infinity;
    for (const site of sites) {
      const d = Math.hypot(source.x - site.x, source.z - site.z);
      if (d < distance) { distance = d; best = site.id; }
    }
    return distance < 9 ? best : null;
  }

  const candidates = [];
  function closeCard() { cardPanel.hidden = true; current = null; }
  function closeList() { listPanel.hidden = true; $('skills-toggle').setAttribute('aria-expanded', 'false'); }

  function frame({camera, mode, player, width, height, intro}) {
    if (mode === 'walk') lastPlayer = player; else lastPlayer = null;
    if (!labelLayer.classList.contains('ready')) labelLayer.classList.add('ready');
    // Dentro da casa os rótulos da vila não fazem sentido.
    labelLayer.hidden = mode === 'room';
    if (mode === 'room') return;
    candidates.length = 0;
    const focusId = mode === 'walk' ? nearestPoi() : null;
    // O aviso de chegada é mais alto em tela estreita: o rótulo do prédio em foco tem de
    // ficar abaixo dele, e não atrás dele.
    const toastEl = $('toast');
    const toastStyle = visibleStyle(toastEl);
    const toastBottom = toastStyle && Number(toastStyle.opacity) > .05 ? toastEl.getBoundingClientRect().bottom : 0;
    const focusFloor = Math.max(175, toastBottom + 34);
    for (const item of labels) {
      const {site, node} = item;
      anchor.set(site.x, site.h + 2.3, site.z);
      projected.copy(anchor).project(camera);
      const distance = camera.position.distanceTo(item.position);
      const front = projected.z < 1 && projected.z > -1 && Math.abs(projected.x) < 1.05;
      // O prédio em foco é o que a tecla E abre: o rótulo dele não pode sumir só porque o topo
      // ficou acima da tela, então ele desce para a faixa logo abaixo do aviso.
      const focus = front && site.id === focusId;
      const visible = front && distance < 78 && (focus || (Math.abs(projected.y) < 1.05 && (site.id === current || !hiddenBy(camera.position, anchor, site))));
      const x = (projected.x * .5 + .5) * width;
      let y = (-projected.y * .5 + .5) * height;
      if (focus) y = Math.min(Math.max(y, focusFloor), height - 110);
      // Fora da tela, embaixo do HUD ou por cima do título de abertura: o rótulo apareceria
      // cortado ou brigaria com os botões.
      const half = item.width / 2;
      const inside = x - half > 10 && x + half < width - 10 && y - 26 > 96 && y < height - 96
        && !(intro && x + half > intro.left && x - half < intro.right && y > intro.top && y - 26 < intro.bottom);
      if (!visible || !inside) { if (node.style.display !== 'none') node.style.display = 'none'; continue; }
      candidates.push({item, x, y, distance, focus});
    }
    // Mais perto primeiro; um rótulo que encosta em outro já colocado fica escondido.
    candidates.sort((a, b) => a.distance - b.distance);
    const placed = [];
    for (const {item, x, y, distance, focus} of candidates) {
      const {site, node} = item;
      const rect = {x1: x - item.width / 2, x2: x + item.width / 2, y1: y - 24, y2: y};
      const overlaps = placed.some(p => !(rect.x2 < p.x1 || rect.x1 > p.x2 || rect.y2 < p.y1 || rect.y1 > p.y2));
      if (overlaps && site.id !== current && !focus) { if (node.style.display !== 'none') node.style.display = 'none'; continue; }
      placed.push(rect);
      node.style.display = '';
      node.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-100%)';
      node.style.opacity = String(Math.max(.3, Math.min(1, (78 - distance) / 30)));
      node.classList.toggle('current', current === site.id);
    }
  }

  return {frame, openCard, closeCard, closeList, openGraph, closeGraph, openDecision, closeDecision, isDecisionOpen: () => Boolean(decisionPanel && !decisionPanel.hidden), openVideo: openVideoModal, closeVideo: closeVideoModal, trapVideoFocus, isVideoOpen: () => !videoModal.hidden, isGraphOpen: () => !graph.hidden, isListOpen: () => !listPanel.hidden, get current() { return current; }, get nearest() { return nearestPoi(); }};
}
