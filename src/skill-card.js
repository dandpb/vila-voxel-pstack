import { SKILLS, BLOCOS, PLAYBOOKS } from './data/skills.js';
import { exemplosDe } from './data/exemplos.js';
import { videoDe } from './data/videos.js';
import { $, el, svg } from './dom.js';

export const EDGE = {
  invoca: { color: '#ffd27a', label: 'invoca' },
  alimenta: { color: '#7fd6c1', label: 'alimenta' },
  exige: { color: '#f08a6b', label: 'exige' },
  substitui: { color: '#b9a4f5', label: 'substitui' },
  outra: { color: '#9aa39a', label: 'outra relação' },
};

const STATUS = {
  sim: { label: 'Funciona no MiniMax Code', cls: 'ok' },
  parcial: { label: 'Funciona em parte', cls: 'warn' },
  nao: { label: 'Não funciona aqui', cls: 'bad' },
};

const short = (id, max = 18) => (id.length > max ? id.slice(0, max - 1) + '…' : id);

export function createSkillCard({
  panel = $('card-panel'),
  sites,
  edges,
  poiById,
  onSelect,
  onClose,
  onEnterRoom,
  onOpenGraph,
  onOpenVideo,
  onGoToSkill,
}) {
  const siteById = Object.fromEntries(sites.map((s) => [s.id, s]));
  const blockById = Object.fromEntries(BLOCOS.map((b) => [b.id, b]));
  const edgeBetween = (a, b) =>
    edges.find((e) => (e.de === a && e.para === b) || (e.de === b && e.para === a));
  let current = null;

  function statusBadge(skill) {
    const info = STATUS[skill.funciona] || STATUS.sim;
    return el('span', 'badge ' + info.cls, info.label);
  }

  function linkButton(id) {
    const skill = SKILLS[id];
    const button = el('button', 'link-skill ' + (skill?.funciona || 'sim'), id);
    button.type = 'button';
    button.style.setProperty('--c', siteById[id]?.color || '#e0a33e');
    button.title = skill?.pt || id;
    button.addEventListener('click', () => onSelect?.(id));
    return button;
  }

  function buildDiagram(skill) {
    const W = 300;
    const H = 176;
    const root = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'mini-graph', role: 'img' });
    const rootTitle = svg('title', {});
    rootTitle.textContent = 'Quem chama e quem é chamado por ' + skill.id;
    root.append(rootTitle);

    const incoming = (skill.chamado_por || []).slice(0, 4);
    const outgoing = (skill.chama || []).slice(0, 4);
    if (!incoming.length && !outgoing.length) {
      const text = svg('text', { x: W / 2, y: H / 2, 'text-anchor': 'middle', class: 'mini-empty' });
      text.textContent = 'Sem conexões registradas com outras skills.';
      root.append(text);
      return root;
    }

    const column = (ids, x) =>
      ids.map((id, i) => ({ id, x, y: H / 2 + (i - (ids.length - 1) / 2) * 36 }));
    const left = column(incoming, 62);
    const right = column(outgoing, W - 62);
    const center = { x: W / 2, y: H / 2 };

    const draw = (from, to, edge) => {
      const info = EDGE[edge?.tipo] || EDGE.outra;
      const midX = (from.x + to.x) / 2;
      root.append(
        svg('path', {
          d: `M${from.x} ${from.y} C${midX} ${from.y} ${midX} ${to.y} ${to.x} ${to.y}`,
          class: 'mini-edge',
          stroke: info.color,
        })
      );
    };

    for (const node of left) {
      draw({ x: node.x + 34, y: node.y }, { x: center.x - 40, y: center.y }, edgeBetween(node.id, skill.id));
    }
    for (const node of right) {
      draw({ x: center.x + 40, y: center.y }, { x: node.x - 34, y: node.y }, edgeBetween(skill.id, node.id));
    }

    const box = (node, isCenter) => {
      const group = svg('g', { class: 'mini-node' + (isCenter ? ' center' : '') });
      const width = isCenter ? 84 : 68;
      const height = isCenter ? 30 : 22;
      const rect = svg('rect', {
        x: node.x - width / 2,
        y: node.y - height / 2,
        width,
        height,
        rx: 6,
      });
      if (isCenter) rect.setAttribute('fill', siteById[skill.id]?.color || '#e0a33e');
      const text = svg('text', { x: node.x, y: node.y + 3, 'text-anchor': 'middle' });
      text.textContent = short(node.id, isCenter ? 14 : 11);
      group.append(rect, text);
      if (!isCenter) {
        group.style.cursor = 'pointer';
        group.addEventListener('click', () => onSelect?.(node.id));
        const nodeTitle = svg('title', {});
        nodeTitle.textContent = node.id;
        group.append(nodeTitle);
      }
      root.append(group);
    };

    for (const node of left) box(node, false);
    for (const node of right) box(node, false);
    box({ id: skill.id, ...center }, true);
    return root;
  }

  function open(id) {
    const skill = SKILLS[id];
    if (!skill) return;
    current = id;
    const block = blockById[skill.cluster];
    panel.replaceChildren();

    const head = el('div', 'panel-head');
    const closeBtn = el('button', 'close-panel', '×');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Fechar cartão');
    closeBtn.addEventListener('click', () => onClose?.());
    head.append(el('h2', null, skill.id), closeBtn);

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
      for (const trigger of skill.gatilho) list.append(el('span', 'chip trigger', trigger));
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
        const card = el('article', 'exemplo');
        card.append(el('span', 'exemplo-num', String(i + 1)));
        const content = el('div', 'exemplo-body');
        content.append(el('strong', null, item.titulo));
        content.append(el('p', 'exemplo-contexto', item.contexto));
        const steps = el('ol', 'exemplo-passos');
        for (const passo of item.passos) steps.append(el('li', null, passo));
        content.append(steps);
        content.append(el('p', 'exemplo-resultado', item.resultado));
        card.append(content);
        list.append(card);
      });
      section.append(list);
      body.append(section);
    }

    const io = el('section', 'card-section');
    io.append(el('h3', null, 'Com quem conversa'), buildDiagram(skill));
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
    enter.addEventListener('click', () => onEnterRoom?.(id));
    foot.append(enter);

    const skillVideo = videoDe(id);
    if (skillVideo) {
      const watchBtn = el('button', 'secondary');
      watchBtn.type = 'button';
      const ico = el('span', null, '▶');
      ico.setAttribute('aria-hidden', 'true');
      watchBtn.append(ico, document.createTextNode(' Assistir vídeo da skill'));
      watchBtn.addEventListener('click', () => onOpenVideo?.(skillVideo));
      foot.append(watchBtn);
    }

    const go = el('button', 'secondary', 'Ir até o prédio');
    go.type = 'button';
    go.addEventListener('click', () => {
      if (poiById[id]) onGoToSkill?.(id);
    });
    const graphButton = el('button', 'secondary', 'Ver no mapa de interações');
    graphButton.type = 'button';
    graphButton.addEventListener('click', () => onOpenGraph?.(id));
    foot.append(go, graphButton);

    panel.append(head, meta, body, foot);
    panel.hidden = false;
    panel.scrollTop = 0;
  }

  function close() {
    panel.hidden = true;
    current = null;
  }

  return {
    open,
    close,
    linkButton,
    get current() {
      return current;
    },
  };
}
