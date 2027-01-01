import { eveEli12 } from './data/eli12-eve.js';
import { openragEli12 } from './data/eli12-openrag.js';
import { fabricaEli12 } from './data/eli12-fabrica.js';
import { workbenchFor } from './vila-eli-workbench.js';
import './vila-eli12.css';

const courses = { ...eveEli12, ...openragEli12, ...fabricaEli12 };

export function createEli12Activities(lesson, { element, button, detail, openLab }) {
  const content = courses[lesson.id];
  const model = element('section', undefined, 'eli-intro');
  const example = element('div');
  example.append(element('p', content.analogy, 'eli-analogy'), element('p', content.boundary));
  model.append(
    element('h3', 'Em linguagem simples'),
    element('p', content.simple),
    detail('Compare com uma situação do dia a dia', example),
  );

  const section = (id, title, className) => {
    const node = element('section', undefined, className);
    node.id = id;
    const heading = element('h3', title);
    heading.tabIndex = -1;
    node.append(heading);
    return node;
  };

  function makeDiagram() {
    const { title, steps } = content.diagram;
    const panel = section('aula-diagrama', title, 'eli-card eli-diagram');
    const flow = element('ol', undefined, 'eli-flow');
    flow.setAttribute('aria-label', 'Etapas do diagrama');
    const current = element('div', undefined, 'eli-step');
    current.setAttribute('aria-live', 'polite');
    const nav = element('div', undefined, 'eli-flow-nav');
    const previous = button('Voltar etapa', 'button eli-secondary', () => showStep(active - 1));
    const next = button('Avançar etapa', 'button eli-secondary', () => showStep(active + 1));
    const progress = element('span', undefined, 'eli-step-count');
    let active = 0;
    const controls = steps.map(({ label }, index) => {
      const node = element('li');
      const trigger = button(undefined, 'eli-node', () => showStep(index));
      trigger.append(
        element('span', String(index + 1), 'eli-node-index'),
        element('span', label, 'eli-node-label'),
      );
      node.append(trigger);
      flow.append(node);
      return trigger;
    });

    function showStep(index) {
      active = Math.min(steps.length - 1, Math.max(0, index));
      controls.forEach((trigger, number) => {
        trigger.dataset.state = number < active ? 'done' : number === active ? 'current' : 'upcoming';
        if (number === active) trigger.setAttribute('aria-current', 'step');
        else trigger.removeAttribute('aria-current');
      });
      const step = steps[active];
      current.replaceChildren(
        element('h4', step.label),
        element('p', step.detail),
        element('code', step.artifact, 'eli-artifact'),
      );
      previous.disabled = active === 0;
      next.disabled = active === steps.length - 1;
      progress.textContent = (active + 1) + ' de ' + steps.length;
    }

    nav.append(previous, progress, next);
    panel.append(flow, current, nav);
    showStep(active);
    return panel;
  }

  function makeExperiment() {
    const exercise = content.experiment;
    const panel = section('aula-pratica', 'Mude a situação', 'eli-card eli-experiment');
    const choices = element('div', undefined, 'eli-choices');
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', 'Situações para comparar');
    const result = element('div', undefined, 'eli-experiment-result');
    result.setAttribute('aria-live', 'polite');
    result.append(element('p', 'Escolha uma situação para ver o que acontece.'));
    let active = -1;
    const controls = exercise.options.map((option, index) => {
      const trigger = button(option.label, 'eli-choice', () => {
        const previous = exercise.options[active];
        if (active === index) return;
        active = index;
        controls.forEach((control, number) => control.setAttribute('aria-pressed', String(number === index)));
        result.dataset.tone = option.tone;
        result.replaceChildren(element('strong', option.result), element('p', option.reason));
        if (previous) {
          const comparison = element('div', undefined, 'eli-comparison');
          comparison.append(element('span', 'Resultado anterior'), element('strong', previous.result));
          result.append(comparison);
        }
      });
      trigger.setAttribute('aria-pressed', 'false');
      choices.append(trigger);
      return trigger;
    });
    panel.append(element('p', exercise.prompt, 'eli-section-lead'), choices, result);
    if (lesson.id === 'recibo-e-gate' || lesson.id === 'conflito-e-frescor') {
      panel.append(button('Testar no laboratório DEMO-42', 'button eli-open-lab', openLab));
    }
    return panel;
  }

  function makeUseCases() {
    const panel = section('aula-usos', 'Use no seu trabalho', 'eli-card eli-use-cases');
    const choices = element('div', undefined, 'eli-choices');
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', 'Casos de uso');
    const scenario = element('dl', undefined, 'eli-use-case');
    scenario.setAttribute('aria-live', 'polite');
    const controls = content.examples.map(({ title }, index) => {
      const trigger = button(title, 'eli-choice', () => selectCase(index));
      choices.append(trigger);
      return trigger;
    });
    function selectCase(index) {
      controls.forEach((control, number) => control.setAttribute('aria-pressed', String(number === index)));
      const example = content.examples[index];
      const rows = [['Situação', example.situation], ['O que fazer', example.action], ['O que conferir', example.evidence]];
      scenario.replaceChildren(...rows.map(([label, text]) => {
        const row = element('div');
        row.append(element('dt', label), element('dd', text));
        return row;
      }));
    }
    panel.append(choices, scenario);
    selectCase(0);
    return panel;
  }

  function jumpTo(id) {
    const target = document.getElementById(id);
    if (!target) return;
    if (target.tagName === 'DETAILS') target.open = true;
    const focus = target.querySelector('h3, summary');
    focus?.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }

  const shortcuts = element('nav', undefined, 'eli-shortcuts');
  shortcuts.setAttribute('aria-label', 'Partes da aula');
  for (const [name, target] of [['Diagrama', 'aula-diagrama'], ['Experimento', 'aula-pratica'], ['Aplicações', 'aula-usos'], ['Detalhes técnicos', 'aula-tecnica']]) {
    shortcuts.append(button(name, 'text-button', () => jumpTo(target)));
  }
  const activities = [model, shortcuts, makeDiagram(), makeExperiment()];
  const workbench = workbenchFor(lesson.id);
  if (workbench) activities.push(workbench);
  activities.push(makeUseCases());
  return activities;
}
