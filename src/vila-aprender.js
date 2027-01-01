import { districts } from './data/eve-openrag.js';
import { canRecordDemo42Receipt, demo42Defaults, demo42Options, simulateDemo42 } from './data/demo42.js';
import practiceGuide from '../docs/laboratorios-eve-openrag.md?url';
import './vila-aprender.css';
import { mountRealLab } from './vila-lab-real.js';
import { createEli12Activities } from './vila-eli12.js';

const byId = (id) => document.getElementById(id);
const lessons = districts.flatMap((district) => district.lessons.map((lesson) => ({ ...lesson, district })));
const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const progressKey = 'vila-dos-agentes:completed:v1';
const routeLabels = { eve: 'Eve', mcp: 'MCP', openrag: 'OpenRAG', cli: 'CLI', review: 'Parecer' };
const formLabels = { document: 'Documento encontrado', mcp: 'Busca via MCP', cli: 'Consulta à CLI', receipt: 'Evidência de AC-2' };
const root = byId('estudo');
const title = byId('lab-title');
const districtButtons = new Map();
const lessonAnswers = new Map();
let selected = lessonById.get(location.hash.slice(1)) ?? lessons[0];
let map;
let mapRequested = false;
let realLab;
let mode = 'lessons';
let completed = readProgress();
let conditions = { ...demo42Defaults };
let result = simulateDemo42(conditions);
let stageIndex = -1;
let playing = false;
let timer;
const previousRun = byId('sim-before');

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressKey) ?? '[]');
    return new Set(Array.isArray(saved) ? saved.filter((id) => lessonById.has(id)) : []);
  } catch {
    return new Set();
  }
}

function rememberProgress() {
  try {
    localStorage.setItem(progressKey, JSON.stringify([...completed]));
  } catch {
    // O progresso continua disponível enquanto a página estiver aberta.
  }
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, className, onClick) {
  const node = element('button', text, className);
  node.type = 'button';
  node.addEventListener('click', onClick);
  return node;
}

function detail(label, content) {
  const node = element('details');
  node.append(element('summary', label), content);
  return node;
}

function focusWorkspace(node) {
  node.focus({ preventScroll: true });
  const bounds = node.getBoundingClientRect();
  if (matchMedia('(max-width: 940px)').matches || bounds.top < 0 || bounds.bottom > innerHeight) {
    node.scrollIntoView({ block: 'start' });
  }
}

for (const district of districts) {
  const control = button(district.name, 'district-button', () => {
    selectLesson(district.lessons[0].id, true);
  });
  control.dataset.district = district.id;
  control.title = district.description;
  districtButtons.set(district.id, control);
  byId('district-list').append(control);
}

for (const [name, id] of [
  ['Escolher ferramentas', 'tools-e-conexoes'],
  ['Buscar em trechos', 'recuperacao'],
  ['Testar o CSV', 'recibo-e-gate'],
]) {
  byId('bench-nav').append(button(name, 'button', () => {
    selectLesson(id);
    const bench = byId('lesson').querySelector('.eli-workbench');
    if (bench) {
      bench.tabIndex = -1;
      bench.focus({ preventScroll: true });
      bench.scrollIntoView({ block: 'start' });
    }
  }));
}

function updateProgress() {
  const progress = byId('progress');
  progress.max = lessons.length;
  progress.value = completed.size;
  byId('progress-caption').textContent = completed.size + ' de ' + lessons.length + ' aulas concluídas';
}

function selectLesson(id, focus = false) {
  const lesson = lessonById.get(id);
  if (!lesson) return;
  selected = lesson;
  showMode('lessons');
  history.replaceState(null, '', '#' + lesson.id);
  map?.select(id);
  if (focus) focusWorkspace(byId('lesson-title'));
}

function renderQuiz(lesson) {
  const quiz = lesson.quiz;
  const wrap = element('div', undefined, 'quiz');
  const group = element('fieldset');
  group.append(element('legend', quiz.question));
  const feedback = element('p', undefined, 'quiz-feedback');
  feedback.setAttribute('role', 'status');
  const options = [];
  quiz.options.forEach((option, index) => {
    const control = button(option, 'quiz-option', () => {
      lessonAnswers.set(lesson.id, index);
      if (index === quiz.correct) {
        completed.add(lesson.id);
        rememberProgress();
        updateProgress();
        renderLessonList();
      }
      showAnswer();
    });
    options.push(control);
    group.append(control);
  });

  function showAnswer() {
    const answer = lessonAnswers.get(lesson.id);
    const scored = answer !== undefined;
    options.forEach((control, index) => {
      control.setAttribute('aria-pressed', String(answer === index));
      control.dataset.outcome = answer === index ? (index === quiz.correct ? 'correct' : 'incorrect') : '';
    });
    if (scored) {
      feedback.textContent = answer === quiz.correct
        ? 'Correto. ' + quiz.explanation
        : 'Tente outra opção. ' + quiz.explanation;
    }
  }

  wrap.append(group, feedback);
  showAnswer();
  return detail(completed.has(lesson.id) ? 'Rever desafio' : 'Teste seu entendimento', wrap);
}

function renderLessonList() {
  const list = selected.district.lessons.map((lesson, index) => {
    const control = button((index + 1) + '. ' + lesson.title, 'lesson-link', () => selectLesson(lesson.id, true));
    if (lesson.id === selected.id) control.setAttribute('aria-current', 'step');
    if (completed.has(lesson.id)) {
      control.dataset.done = 'true';
      control.setAttribute('aria-label', control.textContent + ', concluída');
    }
    return control;
  });
  byId('lesson-list').replaceChildren(...list);
}

function renderLesson() {
  root.dataset.district = selected.district.id;
  districtButtons.forEach((control, id) => control.setAttribute('aria-pressed', String(id === selected.district.id)));
  renderLessonList();
  const titleNode = element('h2', selected.title);
  titleNode.id = 'lesson-title';
  titleNode.tabIndex = -1;
  const article = byId('lesson');
  article.replaceChildren(titleNode, element('p', selected.summary, 'lesson-summary'));
  const technical = element('div');
  for (const section of selected.sections) {
    const block = element('section', undefined, 'lesson-section');
    block.append(element('h3', section.title), element('p', section.body));
    technical.append(block);
  }
  const exercise = element('section', undefined, 'lesson-section');
  exercise.append(element('h3', 'Exercício do laboratório'), element('p', selected.example, 'example'));
  technical.append(exercise);
  const more = detail('O que acontece no código e na operação', technical);
  more.id = 'aula-tecnica';
  more.classList.add('eli-technical');

  article.append(
    ...createEli12Activities(selected, { element, button, detail, openLab }),
    more,
    renderQuiz(selected),
  );
  const links = element('ul', undefined, 'source-list');
  for (const source of selected.sources) {
    const row = element('li');
    const link = element('a', source.label);
    link.href = source.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    row.append(link);
    links.append(row);
  }
  if (links.childElementCount) article.append(detail('Fontes para aprofundar', links));
  const index = lessons.indexOf(selected);
  byId('previous-lesson').disabled = index === 0;
  byId('next-lesson').disabled = index === lessons.length - 1;
}

function showMode(next) {
  mode = next;
  const isSimulation = next === 'lab';
  const isLive = next === 'real';
  const isLessons = next === 'lessons';
  const isGuide = next === 'guide';
  root.closest('.layout').dataset.area = next;
  byId('lesson-view').hidden = !isLessons;
  byId('lab-view').hidden = !isSimulation;
  byId('lab-real-view').hidden = !isLive;
  byId('roteiro').hidden = !isGuide;
  byId('study-lab').setAttribute('aria-pressed', String(isSimulation));
  byId('study-live').setAttribute('aria-pressed', String(isLive));
  byId('study-lessons').setAttribute('aria-pressed', String(isLessons));
  byId('study-guide').setAttribute('aria-pressed', String(isGuide));
  if (!isSimulation) {
    pause();
    map?.setRoute(null);
  }
  if (isLessons) {
    renderLesson();
  } else {
    root.removeAttribute('data-district');
    if (isSimulation) updateSimulation();
    if (isLive) realLab ??= mountRealLab(byId('lab-real-view'));
  }
  if (isLessons || isSimulation) ensureMap();
}

function openGuide(focus = true) {
  showMode('guide');
  history.replaceState(null, '', '#roteiro');
  if (focus) focusWorkspace(byId('guide-title'));
}

function openRealLab(focus = true) {
  showMode('real');
  history.replaceState(null, '', '#laboratorio-real');
  if (focus) focusWorkspace(byId('lab-real-title'));
}

function openLab(focus = true) {
  showMode('lab');
  history.replaceState(null, '', '#simulacao');
  if (stageIndex < 0) map?.overview();
  if (focus) focusWorkspace(title);
}

function updateSimulation() {
  const atEnd = stageIndex === result.stages.length - 1;
  const current = result.stages[stageIndex];
  byId('play-sim').textContent = playing ? 'Pausar' : atEnd ? 'Repetir' : current ? 'Continuar' : 'Executar';
  byId('lab-fields').disabled = playing;
  byId('sim-progress').textContent = playing
    ? `Etapa ${stageIndex + 1} de ${result.stages.length} · ${current.title}. Pause para mudar as condições.`
    : '';
  byId('step-sim').disabled = atEnd;
  byId('apply-receipt').hidden = !atEnd || !canRecordDemo42Receipt(conditions);
  const items = result.stages.map((stage, index) => {
    const item = element('li', routeLabels[stage.id]);
    item.dataset.stage = stage.id;
    if (index < stageIndex) item.dataset.complete = 'true';
    if (index === stageIndex) item.setAttribute('aria-current', 'step');
    return item;
  });
  byId('route-list').replaceChildren(...items);
  const stage = current?.id;
  const route = stage === 'openrag' && conditions.mcp === 'indisponivel' ? 'mcp' : stage;
  map?.setRoute(mode === 'lab' ? route ?? null : null);

  const out = byId('lab-result');
  if (!current) {
    out.replaceChildren(element('p', 'Execute a simulação para ver as consultas e o parecer.'));
    return;
  }
  const trace = element('ol', undefined, 'trace');
  result.stages.slice(0, stageIndex + 1).forEach((stage, index) => {
    const row = element('li');
    const item = detail(stage.title, element('p', stage.body));
    item.append(element('code', stage.detail));
    item.open = index === stageIndex;
    row.append(item);
    trace.append(row);
  });
  out.replaceChildren(trace);
  if (atEnd) {
    const summary = element('div', undefined, 'verdict');
    summary.dataset.ready = String(result.verdict === 'PRONTA PARA REVISÃO');
    if (!previousRun.hidden) summary.append(element('p', 'Resultado atual', 'comparison'));
    summary.append(element('strong', result.verdict), element('p', result.next));
    out.append(summary);
  }
}

function pause() {
  if (!playing) return;
  clearTimeout(timer);
  playing = false;
  updateSimulation();
}

function resetSimulation() {
  pause();
  stageIndex = -1;
  result = simulateDemo42(conditions);
  updateSimulation();
}

function changeCondition(field, value) {
  if (stageIndex === result.stages.length - 1) {
    const evidence = result.stages.find((stage) => stage.id === 'cli');
    previousRun.dataset.ready = String(result.verdict === 'PRONTA PARA REVISÃO');
    previousRun.replaceChildren(
      element('p', 'Resultado anterior', 'comparison'),
      element('strong', result.verdict),
      element('p', evidence.body),
    );
    previousRun.hidden = false;
  }
  conditions = { ...conditions, [field]: value };
  resetSimulation();
}

function advance() {
  stageIndex += 1;
  if (stageIndex === result.stages.length - 1) playing = false;
  updateSimulation();
  if (playing) timer = setTimeout(advance, 1550);
}

function run() {
  if (playing) {
    pause();
    return;
  }
  if (stageIndex === result.stages.length - 1) resetSimulation();
  playing = true;
  advance();
}

byId('practice-guide').href = practiceGuide;
byId('guide-setup').href = practiceGuide;
const controls = new Map();
for (const [field, values] of Object.entries(demo42Options)) {
  const label = element('label', formLabels[field]);
  const select = element('select');
  select.name = field;
  for (const { value, label: text } of values) {
    const option = element('option', text);
    option.value = value;
    select.append(option);
  }
  select.value = conditions[field];
  select.addEventListener('change', () => changeCondition(field, select.value));
  controls.set(field, select);
  label.append(select);
  byId('lab-inputs').append(label);
}

byId('open-live-lab').addEventListener('click', () => openRealLab());
byId('study-guide').addEventListener('click', () => openGuide());
byId('study-live').addEventListener('click', () => openRealLab(false));
byId('open-lab-route').addEventListener('click', () => openLab());
byId('study-lab').addEventListener('click', () => openLab(false));
byId('study-lessons').addEventListener('click', () => selectLesson(selected.id));
byId('map-overview').addEventListener('click', () => map?.overview());
byId('previous-lesson').addEventListener('click', () => selectLesson(lessons[lessons.indexOf(selected) - 1]?.id, true));
byId('next-lesson').addEventListener('click', () => selectLesson(lessons[lessons.indexOf(selected) + 1]?.id, true));
byId('play-sim').addEventListener('click', run);
byId('step-sim').addEventListener('click', () => {
  pause();
  advance();
});
byId('reset-sim').addEventListener('click', () => {
  previousRun.hidden = true;
  previousRun.replaceChildren();
  conditions = { ...demo42Defaults };
  controls.forEach((control, key) => { control.value = conditions[key]; });
  resetSimulation();
});
byId('apply-receipt').addEventListener('click', () => {
  if (stageIndex !== result.stages.length - 1 || !canRecordDemo42Receipt(conditions)) return;
  controls.get('receipt').value = 'aprovado';
  changeCondition('receipt', 'aprovado');
  byId('play-sim').focus();
  run();
});
window.addEventListener('hashchange', () => {
  if (location.hash === '#roteiro') openGuide();
  else if (location.hash === '#laboratorio-real') openRealLab();
  else if (location.hash === '#simulacao') openLab();
  else selectLesson(location.hash.slice(1), true);
});
updateProgress();
renderLesson();
updateSimulation();

async function initializeMap() {
  const notice = byId('map-notice');
  try {
    const { createLearningMap } = await import('./vila-aprender-map.js');
    map = createLearningMap({
      canvas: byId('learning-world'),
      labels: byId('map-labels'),
      districts,
      onSelect: (id) => selectLesson(id, true),
    });
    if (mode === 'lab') map.setRoute(result.stages[stageIndex]?.id ?? null);
    else if (lessonById.has(location.hash.slice(1))) map.select(selected.id);
    notice.hidden = true;
    byId('map-overview').disabled = false;
  } catch (error) {
    console.warn('Diorama indisponível:', error);
    notice.textContent = 'Use a lista de aulas para explorar os bairros.';
  }
}

function ensureMap() {
  if (mapRequested) return;
  mapRequested = true;
  void initializeMap();
}

if (location.hash === '#roteiro') openGuide(false);
else if (location.hash === '#laboratorio-real') openRealLab(false);
else if (location.hash === '#simulacao') openLab(false);
else ensureMap();
