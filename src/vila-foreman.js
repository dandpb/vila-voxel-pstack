import './vila-aprender.css';
import './vila-foreman.css';
import { conceptGroups } from './data/foreman-conceitos.js';
import { cases, decisions, initial, nextStage, outcome, reflections, route, source, steps } from './data/foreman-casos.js';
import { lessonFor } from './data/foreman-aula.js';

const byId = id => document.getElementById(id);
const make = (tag, text) => {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  return el;
};
function external(link, url) {
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}
const codeLink = path => external(make('a', path.split('/').pop().split('#')[0] + ' ↗'), source(path));
for (const link of document.querySelectorAll('[data-path]')) external(link, source(link.dataset.path));

const scenario = byId('scenario');
cases.forEach((item, index) => scenario.add(new Option(item.name, index)));
for (const [value, config] of Object.entries(decisions)) byId('evidence').add(new Option(config.label, value));
let state = initial();
let history = [];
const current = () => cases[scenario.selectedIndex];

function renderTrack() {
  const { stage } = state;
  const item = current();
  const lane = route(item.signals);
  const path = ['intake', 'triage'];
  if (stage === 'intake' || stage === 'triage') path.push('next');
  else if (lane === 'pipeline') {
    if (item.signals.needs_research) path.push('research');
    path.push('analysis', 'implement', 'review');
    if (stage === 'rejected' || stage === 'stopped') path.push(stage);
    else path.push('draft', 'handoff');
  } else path.push(lane);
  byId('track').replaceChildren(...path.map((key, i) => {
    const li = make('li', steps[key] ?? 'Destino');
    if (key === stage) li.setAttribute('aria-current', 'step');
    if (i < path.indexOf(stage) || stage === 'end') li.className = 'past';
    return li;
  }));
  byId('log-label').textContent = 'Histórico de decisões (' + history.length + ')';
  byId('log').replaceChildren(...history.map(line => make('li', line)));
  byId('trail').hidden = !history.length;
}

function finish(key) {
  const [title, text] = outcome[key];
  byId('role').textContent = 'Fim da simulação';
  byId('title').textContent = title;
  byId('explain').textContent = text;
  byId('signal').textContent = 'Decisões da sessão';
  byId('sample').textContent = history.join('\n');
  byId('trail').hidden = true;
  byId('question').textContent = 'Explique com suas palavras. ' + reflections[key][0];
  byId('compare').textContent = reflections[key][1];
  byId('reflection').hidden = false;
  byId('reflection').open = false;
  const next = (scenario.selectedIndex + 1) % cases.length;
  const another = make('button', 'Experimentar ' + cases[next].name.slice(5) + ' →');
  another.className = 'button button-primary';
  another.onclick = () => {
    scenario.selectedIndex = next;
    restart();
  };
  const practice = make('a', 'Comparar com o CI');
  practice.href = '#pratica';
  byId('answers').append(another, practice);
}

function choose(button, key, lesson) {
  const good = key === lesson.correct;
  const feedback = byId('feedback');
  for (const el of byId('answers').children) delete el.dataset.choice;
  feedback.dataset.good = String(good);
  feedback.replaceChildren(make('strong', good ? 'Você acertou. ' : 'Tente de novo. '), document.createTextNode(good ? lesson.why : lesson.hint));
  button.dataset.choice = good ? 'good' : 'retry';
  if (!good) return;
  if (state.stage === 'intake') byId('retry-result').textContent = byId('retry-result').dataset.id + ' → 200 · mesma sessão';
  for (const el of byId('answers').children) el.disabled = true;
  byId('evidence').disabled = true;
  const next = nextStage(current(), state);
  const proceed = byId('continue');
  proceed.textContent = steps[next] ? 'Avançar · ' + steps[next] + ' →' : 'Conferir o desfecho →';
  proceed.hidden = false;
  proceed.onclick = () => {
    const keyResult = ['triage', 'review'].includes(state.stage) ? ' (' + key + ')' : '';
    history.push(steps[state.stage] + ' → ' + lesson.options[key] + keyResult);
    if (state.stage === 'review' && next === 'implement') {
      state.revision++;
      state.evidence = 'pass';
    }
    state.stage = outcome[state.stage] ? 'end' : next;
    render(true);
  };
  proceed.focus({ preventScroll: true });
  proceed.scrollIntoView({ block: 'nearest' });
}

function render(moveFocus = false) {
  const item = current();
  const id = scenario.selectedIndex ? 'DEMO-42-' + (scenario.selectedIndex + 1) : 'DEMO-42';
  byId('ticket').textContent = id + ' · ' + item.title;
  byId('brief').textContent = item.body;
  byId('continue').hidden = true;
  byId('reflection').hidden = true;
  byId('experiment').hidden = state.stage !== 'review';
  byId('evidence').disabled = false;
  byId('evidence').value = state.evidence;
  const preview = byId('preview');
  const compact = ['review', 'intake'].includes(state.stage);
  preview.hidden = !compact;
  byId('raw').hidden = !compact;
  if (compact) byId('raw').append(byId('sample'));
  else byId('raw').before(byId('sample'));
  if (moveFocus) byId('raw').open = false;
  if (state.stage === 'intake') {
    const retry = make('code', id + ' → Qual resposta?');
    retry.id = 'retry-result';
    retry.dataset.id = id;
    preview.replaceChildren(
      make('span', 'Envio 1'), make('code', id + ' → 202 · aceito'),
      make('span', 'Envio 2'), retry,
    );
    preview.dataset.passed = 'true';
  } else if (state.stage === 'review') {
    const actual = { pass: 'data,equipe,acao', missing: 'Arquivo vazio · 0 bytes', wrong: 'Teste removido do código' };
    preview.replaceChildren(
      make('span', 'AC-1 · CI'), make('code', '✓ Passou'),
      make('span', 'AC-2 · Regra'), make('code', 'data,equipe,acao'),
      make('span', 'AC-2 · Evidência'), make('code', actual[state.evidence]),
    );
    preview.dataset.passed = String(decisions[state.evidence].pass);
  }
  for (const id of ['answers', 'feedback', 'sources']) byId(id).replaceChildren();
  renderTrack();
  const end = state.stage === 'end' ? route(item.signals) : state.stage;
  if (['end', 'handoff', 'stopped', 'rejected'].includes(state.stage)) finish(end);
  else {
    const lesson = lessonFor(item, state, id);
    for (const [el, value] of Object.entries({ role: lesson.role, title: lesson.title, explain: lesson.text, question: lesson.question, signal: lesson.signal })) byId(el).textContent = value;
    byId('sample').textContent = JSON.stringify(lesson.sample, null, 2);
    for (const [key, label] of Object.entries(lesson.options)) {
      const button = make('button', label);
      button.className = 'button';
      button.onclick = () => choose(button, key, lesson);
      byId('answers').append(button);
    }
    byId('sources').append('No código', codeLink(lesson.path));
    if (lesson.extraPath) byId('sources').append(codeLink(lesson.extraPath));
    if (lesson.extra) byId('sources').append(external(make('a', lesson.extra[0] + ' ↗'), lesson.extra[1]));
  }
  if (moveFocus) {
    byId('title').focus({ preventScroll: true });
    byId('missao').scrollIntoView({ block: 'start' });
  }
}
function restart() {
  history = [];
  state = initial();
  render(true);
}
scenario.onchange = restart;
byId('reset').onclick = restart;
byId('evidence').onchange = event => {
  state.evidence = event.target.value;
  render();
};
render();

function updateRoute() {
  const lane = route({
    type: byId('is-question').checked ? 'question' : 'bug',
    actionable: byId('actionable').checked,
    needs_clarification: byId('unclear').checked,
    duplicates: byId('similar').checked ? [17] : [],
  });
  for (const el of byId('priority').children) {
    if (el.dataset.lane === lane) el.setAttribute('aria-current', 'step');
    else el.removeAttribute('aria-current');
  }
  byId('selected-route').textContent = 'Rota escolhida → ' + lane;
}
byId('flags').onchange = updateRoute;
updateRoute();

for (const [index, group] of conceptGroups.entries()) {
  const section = make('section');
  section.append(make('h3', (index + 1) + ' · ' + group.title));
  for (const item of group.items) {
    const entry = make('details');
    entry.append(make('summary', item.name), make('p', item.simple));
    const example = make('p', item.example);
    example.className = 'example';
    entry.append(example);
    const links = make('div');
    if (item.path) links.append(codeLink(item.path));
    if (item.docs) links.append(external(make('a', 'Ler no Eve ↗'), item.docs));
    entry.append(links);
    section.append(entry);
  }
  byId('groups').append(section);
}
const ci = byId('ci');
ci.onchange = () => {
  const result = {
    true: 'O erro é reproduzível no código. O implementador corrige a branch e o revisor confere de novo.',
    false: 'O problema é de infraestrutura. Relate a falha para o time responsável pelo ambiente.',
    null: 'A causa continua desconhecida. Peça a uma pessoa o registro que falta antes de alterar o código.',
  }[ci.value];
  byId('diagnosis').replaceChildren(make('code', 'fix_with_code = ' + ci.value), document.createTextNode(result));
};
ci.onchange();
