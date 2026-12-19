import { SKILLS, BLOCOS } from './data/skills.js';
import { $, el } from './dom.js';

export function createSkillsList({
  panel = $('skills-panel'),
  toggleBtn = $('skills-toggle'),
  searchInput = $('skills-search'),
  listEl = $('skills-list'),
  closeBtn = $('skills-close'),
  onSelect,
  onClose,
}) {
  function render() {
    const term = (searchInput.value || '').trim().toLowerCase();
    listEl.replaceChildren();
    for (const block of BLOCOS) {
      const matches = block.skills.filter((id) => {
        const skill = SKILLS[id];
        return !term || id.toLowerCase().includes(term) || (skill.pt || '').toLowerCase().includes(term);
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
        item.addEventListener('click', () => onSelect?.(id));
        group.append(item);
      }
      listEl.append(group);
    }
    if (!listEl.children.length) {
      listEl.append(el('p', 'muted', 'Nenhuma skill com esse termo.'));
    }
  }

  searchInput.addEventListener('input', render);
  closeBtn?.addEventListener('click', () => onClose?.());
  render();

  return {
    open() {
      panel.hidden = false;
      toggleBtn?.setAttribute('aria-expanded', 'true');
      searchInput.focus();
    },
    close() {
      panel.hidden = true;
      toggleBtn?.setAttribute('aria-expanded', 'false');
    },
    isOpen: () => !panel.hidden,
  };
}
