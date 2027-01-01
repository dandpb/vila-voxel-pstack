import './vila-lab-real.css';

const endpoint = '/api/lab-real';
const questions = [
  ['misto', 'Como testar o CSV vazio e a DEMO-42 pode avançar?'],
  ['procedimento', 'O que o runbook diz sobre o CSV vazio?'],
  ['estado', 'Qual é o estado atual da DEMO-42 pela CLI?'],
];
const header = 'data,equipe,acao\n';
const serviceNames = { eve: 'Eve', openai: 'OpenAI', openrag: 'OpenRAG', cli: 'CLI' };
const signalRoles = { eve: 'Coordena o turno', openai: 'Interpreta a pergunta', openrag: 'Busca via MCP', cli: 'Confere a entrega' };
const timeFormat = new Intl.DateTimeFormat('pt-BR', { timeStyle: 'medium' });

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function action(label, className = 'button') {
  const button = element('button', label, className);
  button.type = 'button';
  return button;
}

function stage(number, title, intro) {
  const section = element('section', undefined, 'real-lab-stage');
  const heading = element('h3');
  heading.append(element('span', number, 'real-lab-number'), document.createTextNode(title));
  section.append(heading, element('p', intro, 'real-lab-note'));
  return section;
}

function displayValue(value) {
  if (typeof value === 'string') return value;
  if (value === null || value === undefined) return '';
  return JSON.stringify(value, null, 2);
}

function hasService(value) {
  return value === true || value === 'ready' || value === 'available' || value === 'disponível';
}

async function request(path = '', payload) {
  let response;
  try {
    response = await fetch(endpoint + path, {
      signal: AbortSignal.timeout(payload === undefined ? 8000 : 120000),
      ...(payload === undefined ? {} : {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }),
    });
  } catch (error) {
    if (error.name === 'TimeoutError') throw new Error('O laboratório local demorou para responder. Confira os serviços e tente novamente.');
    throw new Error('O laboratório local está indisponível. Inicie o servidor da vila com a API do laboratório.');
  }
  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    const message = typeof payload?.message === 'string' ? payload.message : payload?.error;
    throw new Error(typeof message === 'string' ? message : 'A API do laboratório retornou HTTP ' + response.status + '.');
  }
  return response;
}

async function readJson(response) {
  return response.json().catch(() => {
    throw new Error('Esta página ainda não está ligada à API do laboratório local.');
  });
}

async function readTurn(response, onEvent) {
  if (!response.body || !response.headers.get('content-type')?.includes('ndjson')) {
    throw new Error('O Eve não abriu o fluxo de eventos esperado.');
  }
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let pending = '';
  let result;
  function accept(line) {
    if (!line.trim()) return;
    let message;
    try {
      message = JSON.parse(line);
    } catch {
      throw new Error('A trilha do Eve chegou em um formato inválido.');
    }
    if (message.type === 'event') onEvent(message);
    if (message.type === 'error') throw new Error(message.message || 'O Eve encerrou o turno com erro.');
    if (message.type === 'result') result = message;
  }

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      pending += value;
      const lines = pending.split('\n');
      pending = lines.pop();
      for (const line of lines) accept(line);
      if (pending.length > 128_000) throw new Error('Um evento da trilha excedeu o tamanho esperado.');
    }
    accept(pending);
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
  if (!result) throw new Error('O Eve terminou sem devolver a resposta do turno.');
  return result;
}

function sourceName(source) {
  if (typeof source === 'string') return source;
  return source?.name ?? source?.filename ?? source?.title ?? 'Fonte recuperada';
}

function receiptName(receipt) {
  return typeof receipt === 'string' ? receipt : receipt?.path ?? receipt?.name ?? displayValue(receipt);
}

export function mountRealLab(container) {
  const panel = element('div', undefined, 'real-lab');
  const title = element('h2', 'Laboratório real da DEMO-42');
  title.id = 'lab-real-title';
  title.tabIndex = -1;

  const description = element('p', 'Com uma cópia da entrega, faça uma pergunta ao Eve, rode o teste de AC-2 e compare os dois pareceres.', 'real-lab-intro');
  const sent = element('p', 'O Eve envia a pergunta escolhida e o contexto fictício à OpenAI. O teste grava o CSV e o recibo na cópia local.', 'real-lab-note');
  const services = element('ul', undefined, 'real-lab-services');
  services.setAttribute('aria-label', 'Disponibilidade dos serviços');
  const refresh = action('Atualizar conexão', 'text-button');
  const connections = element('div', undefined, 'real-lab-connections');
  connections.append(services, refresh);

  const status = element('p', undefined, 'real-lab-status');
  status.setAttribute('role', 'status');
  const errorBox = element('p', undefined, 'real-lab-error');
  errorBox.setAttribute('role', 'alert');
  errorBox.hidden = true;

  const controls = element('div', undefined, 'real-lab-controls');
  const setup = stage('1', 'Prepare uma cópia', 'A CLI registra os recibos no diretório desta cópia.');
  const create = action('Criar cópia da DEMO-42', 'button button-primary');
  const copyInfo = element('p', undefined, 'real-lab-copy');
  copyInfo.hidden = true;
  setup.append(create, copyInfo);

  const ask = stage('2', 'Faça a primeira consulta', 'Para montar o antes e depois, use a pergunta que combina as duas consultas e confira o parecer antes de testar o CSV.');
  const queryLabel = element('label', 'Pergunta para o Eve', 'real-lab-field');
  const query = element('select');
  for (const [value, text] of questions) {
    const option = element('option', text);
    option.value = value;
    query.append(option);
  }
  queryLabel.append(query);
  const send = action('Consultar o Eve', 'button button-primary');
  ask.append(queryLabel, send);

  const check = stage('3', 'Rode o teste do CSV', 'Qual amostra passa? Teste Uma linha extra e depois Só cabeçalho. AC-2 exige data,equipe,acao, nessa ordem, e zero linhas de dados.');
  const csvLabel = element('label', 'CSV da cópia', 'real-lab-field');
  const csv = element('textarea');
  csv.rows = 4;
  csv.maxLength = 1000;
  csv.spellcheck = false;
  csv.wrap = 'off';
  csvLabel.append(csv);
  const sampleOK = action('Só cabeçalho');
  const sampleBad = action('Uma linha extra');
  const presets = element('div', undefined, 'real-lab-presets');
  presets.append(sampleOK, sampleBad);
  const runTest = action('Executar AC-2 e gravar recibo', 'button button-primary');
  const testResult = element('div', undefined, 'real-lab-check-result');
  testResult.setAttribute('aria-live', 'polite');
  const scope = element('p', 'O validador lê a amostra acima. Para testar o exportador, use o CSV que ele produzir para uma lista vazia.', 'real-lab-note');
  check.append(csvLabel, presets, scope, runTest, testResult);

  const repeat = stage('4', 'Consulte depois do teste', 'O Eve consulta a cópia na mesma sessão. Compare o parecer da CLI e confira o recibo que explica o resultado.');
  const again = action('Consultar de novo', 'button button-primary');
  repeat.append(again);
  controls.append(setup, ask, check, repeat);

  const activity = element('div', undefined, 'real-lab-reading');
  const compare = element('section', undefined, 'real-lab-card');
  compare.append(element('h3', 'Parecer da CLI'));
  const verdicts = element('dl', undefined, 'real-lab-verdicts');
  const beforeCard = element('div');
  const beforeText = element('dd');
  beforeCard.append(element('dt', 'Antes do teste'), beforeText);
  const afterCard = element('div');
  const afterText = element('dd');
  afterCard.append(element('dt', 'Depois do teste'), afterText);
  verdicts.append(beforeCard, afterCard);
  compare.append(verdicts);
  const cliEvidence = element('div', undefined, 'real-lab-extra');
  compare.append(cliEvidence);

  const replyCard = element('section', undefined, 'real-lab-card');
  replyCard.append(element('h3', 'Resposta do modelo'));
  const modelReply = element('p', 'A resposta aparece aqui quando o turno terminar.', 'real-lab-note real-lab-reply');
  const context = element('div', undefined, 'real-lab-extra');
  replyCard.append(modelReply, context);

  const traceCard = element('section', undefined, 'real-lab-card');
  traceCard.append(element('h3', 'Sinais desta cópia'), element('p', 'Abra um sinal para conferir sua origem e os dados da chamada.', 'real-lab-note'));
  const signalMap = element('div', undefined, 'real-lab-signal-map');
  signalMap.setAttribute('role', 'group');
  signalMap.setAttribute('aria-label', 'Diagrama dos serviços no laboratório');
  const nodes = {};
  const satellites = element('div', undefined, 'real-lab-signal-tools');
  for (const [source, name] of Object.entries(serviceNames)) {
    const node = element('div', undefined, 'real-lab-signal-node');
    node.dataset.source = source;
    const indicator = element('span', 'Aguardando sinal', 'real-lab-signal-indicator');
    node.append(element('strong', name), element('span', signalRoles[source]), indicator);
    nodes[source] = { node, indicator };
    (source === 'eve' ? signalMap : satellites).append(node);
  }
  signalMap.append(satellites);
  const events = element('ol', undefined, 'real-lab-events');
  events.setAttribute('role', 'log');
  events.setAttribute('aria-label', 'Trilha de eventos do laboratório');
  const noEvents = element('p', 'Os sinais aparecem durante as consultas e checagens.', 'real-lab-note');
  traceCard.append(signalMap, noEvents, events);
  activity.append(compare, replyCard, traceCard);

  const grid = element('div', undefined, 'real-lab-grid');
  grid.append(controls, activity);
  panel.append(title, description, sent, connections, status, errorBox, grid);
  container.replaceChildren(panel);

  let serviceState = null;
  let copy = null;
  let busy = false;
  let checkCount = 0;
  let initialVerdict = null;
  let previousObservation = null;
  let lastObservation = null;

  function startCopy(value) {
    copy = value?.id ? value : null;
    csv.value = copy?.csv ?? header;
    checkCount = 0;
    initialVerdict = null;
    previousObservation = null;
    lastObservation = null;
    for (const { node, indicator } of Object.values(nodes)) {
      node.dataset.active = 'false';
      indicator.textContent = 'Aguardando sinal';
    }
    events.replaceChildren();
    noEvents.hidden = false;
    testResult.replaceChildren();
    cliEvidence.replaceChildren();
    modelReply.textContent = 'A resposta aparece aqui quando o turno terminar.';
    context.replaceChildren();
    showComparison();
  }

  function showComparison() {
    const before = checkCount ? previousObservation : initialVerdict;
    beforeText.textContent = before?.verdict ?? 'Aguardando consulta';
    afterText.textContent = lastObservation && checkCount && lastObservation.checkCount === checkCount
      ? lastObservation.verdict
      : 'Aguardando consulta';
    for (const field of [beforeText, afterText]) {
      field.dataset.ready = String(field.textContent === 'PRONTA PARA REVISÃO');
    }
  }

  function syncControls() {
    const eveReady = hasService(serviceState?.services?.eve);
    create.disabled = busy || !serviceState;
    refresh.disabled = busy;
    send.disabled = again.disabled = busy || !copy || !eveReady;
    again.disabled ||= checkCount === 0;
    query.disabled = busy || !copy;
    runTest.disabled = csv.disabled = sampleOK.disabled = sampleBad.disabled = busy || !copy;
    copyInfo.hidden = !copy;
    copyInfo.textContent = copy ? copy.id + ' · candidato nº ' + copy.candidate : '';
    create.textContent = copy ? 'Criar outra cópia' : 'Criar cópia da DEMO-42';
    const lanes = [
      ['API local', Boolean(serviceState)],
      ['Eve', eveReady],
      ['OpenRAG', hasService(serviceState?.services?.openrag)],
    ];
    services.replaceChildren(...lanes.map(([name, active]) => {
      const item = element('li', name + ' · ' + (active ? 'Disponível' : 'Indisponível'));
      item.dataset.active = String(active);
      return item;
    }));
  }

  async function perform(label, handler, onError) {
    if (busy) return;
    busy = true;
    status.textContent = label;
    errorBox.hidden = true;
    syncControls();
    try {
      status.textContent = (await handler()) ?? '';
    } catch (error) {
      onError?.();
      status.textContent = '';
      errorBox.hidden = false;
      errorBox.textContent = error.message || 'O laboratório não concluiu a ação.';
    } finally {
      busy = false;
      syncControls();
    }
  }

  function refreshStatus() {
    return perform('Conferindo a conexão local…', async () => {
      serviceState = await readJson(await request());
      if (serviceState.copy?.id !== copy?.id) {
        startCopy(serviceState.copy);
        for (const entry of serviceState.history ?? []) {
          if (entry.type === 'event') appendEvent(entry);
          if (entry.type === 'result') showTurn(entry, entry.question ?? 'misto');
          if (entry.type === 'check') showCheck(entry);
        }
        if (!checkCount && copy?.latestReceipt) showCheck(copy.latestReceipt);
      }
      if (!hasService(serviceState.services?.eve)) return 'O Eve ainda precisa estar disponível para consultar a OpenAI.';
      if (!hasService(serviceState.services?.openrag)) return 'O OpenRAG está indisponível. A consulta do estado pela CLI continua disponível.';
      return copy ? 'Cópia pronta para continuar.' : 'Conexão ativa. Crie uma cópia para começar.';
    }, () => { serviceState = null; });
  }

  function appendEvent(event) {
    const nearBottom = events.scrollHeight - events.scrollTop - events.clientHeight < 24;
    if (events.childElementCount === 150) events.firstElementChild.remove();
    const item = element('li', undefined, 'real-lab-event');
    const service = String(event.source ?? 'eve').toLowerCase();
    item.dataset.source = service;
    if (Object.hasOwn(nodes, service)) {
      const { node, indicator } = nodes[service];
      node.dataset.active = 'true';
      indicator.textContent = 'Sinal recebido';
    }
    const wrapper = element('details');
    const label = element('summary');
    const stamp = new Date(event.at ?? event.timestamp ?? Date.now());
    const clock = element('time', timeFormat.format(Number.isNaN(stamp.valueOf()) ? new Date() : stamp));
    if (!Number.isNaN(stamp.valueOf())) clock.dateTime = stamp.toISOString();
    label.append(
      element('span', serviceNames[service] ?? event.source ?? 'Eve', 'real-lab-event-source'),
      element('span', event.label || 'Evento recebido'),
      clock,
    );
    const detail = displayValue(event.detail);
    wrapper.append(label);
    if (detail) wrapper.append(element('pre', detail));
    item.append(wrapper);
    events.append(item);
    noEvents.hidden = true;
    if (nearBottom) events.scrollTop = events.scrollHeight;
  }

  function showTurn(result, question) {
    modelReply.textContent = result.reply ?? 'O turno terminou sem texto do modelo.';
    context.replaceChildren();
    if (result.model) context.append(element('p', 'Modelo · ' + result.model, 'real-lab-note'));
    if (result.sessionId) context.append(element('p', 'Sessão do Eve ' + result.sessionId, 'real-lab-note'));
    const usage = result.usage;
    if (usage && Number.isFinite(usage.inputTokens) && Number.isFinite(usage.outputTokens)) {
      context.append(element('p', 'Uso do modelo · ' + usage.inputTokens + ' tokens de entrada e ' + usage.outputTokens + ' de saída', 'real-lab-note'));
    }
    if (Array.isArray(result.sources) && result.sources.length) {
      context.append(element('h4', 'Fontes recuperadas pelo OpenRAG'));
      const sourceList = element('ul', undefined, 'real-lab-source-list');
      for (const source of result.sources) {
        const item = element('li', sourceName(source));
        const snippet = source?.snippet ?? source?.text;
        const location = [
          Number.isFinite(source?.page) ? 'Página ' + source.page : '',
          Number.isFinite(source?.score) ? 'Pontuação da busca ' + source.score.toLocaleString('pt-BR', { maximumFractionDigits: 3 }) : '',
        ].filter(Boolean);
        if (location.length) item.append(element('p', location.join(' · '), 'real-lab-note'));
        if (snippet) item.append(element('p', snippet.length === 460 ? snippet.trimEnd() + '…' : snippet, 'real-lab-note'));
        sourceList.append(item);
      }
      context.append(sourceList);
    }
    if (result.verdict) {
      lastObservation = { verdict: result.verdict, checkCount, question };
      if (!checkCount && !initialVerdict) initialVerdict = lastObservation;
    }
    cliEvidence.replaceChildren();
    if (result.verdict) cliEvidence.append(element('p', 'Última leitura da ferramenta ' + result.verdict, 'real-lab-note'));
    const extra = displayValue(result.cli ?? result.evidence);
    if (extra) {
      const details = element('details');
      details.append(element('summary', 'Dados retornados pela CLI'), element('pre', extra));
      cliEvidence.append(details);
    }
    showComparison();
  }

  function showCheck(result) {
    if (lastObservation?.checkCount === checkCount) previousObservation = lastObservation;
    else if (!checkCount) previousObservation = initialVerdict;
    checkCount += 1;
    const receipt = receiptName(result.receipt);
    const headline = result.code === 0 ? 'AC-2 passou · código 0' : 'AC-2 falhou · código ' + result.code;
    const entry = element('div', undefined, 'real-lab-receipt');
    entry.append(
      element('strong', headline),
      element('p', 'Candidato nº ' + result.candidate),
    );
    if (receipt) entry.append(element('code', receipt));
    if (result.output) entry.append(element('pre', displayValue(result.output)));
    if (testResult.childElementCount === 2) testResult.firstElementChild.remove();
    testResult.append(entry);
    cliEvidence.replaceChildren(element('p', 'Há um recibo novo. Use Consultar de novo para conferir o parecer da CLI.', 'real-lab-note'));
    appendEvent({ source: 'CLI', label: headline, at: result.at, detail: [receipt, displayValue(result.output)].filter(Boolean).join('\n') });
    showComparison();
  }

  function turn(question) {
    return perform('Aguardando os sinais do Eve…', async () => {
      modelReply.textContent = 'Aguardando a resposta deste turno.';
      context.replaceChildren();
      const path = '/copies/' + encodeURIComponent(copy.id) + '/turn';
      const result = await readTurn(await request(path, { question }), appendEvent);
      showTurn(result, question);
      return 'Consulta concluída.';
    }, () => { modelReply.textContent = 'Este turno terminou sem resposta.'; });
  }

  refresh.addEventListener('click', refreshStatus);
  create.addEventListener('click', () => perform('Preparando uma cópia da DEMO-42…', async () => {
    startCopy(await readJson(await request('/copies', {})));
    return 'Cópia pronta. Use a primeira consulta para observar o parecer antes do teste.';
  }));
  send.addEventListener('click', () => turn(query.value));
  again.addEventListener('click', () => turn(previousObservation?.question ?? 'misto'));
  sampleOK.addEventListener('click', () => { csv.value = header; });
  sampleBad.addEventListener('click', () => { csv.value = header + '2026-12-09,plataforma,revisar\n'; });
  runTest.addEventListener('click', () => perform('A CLI está conferindo o CSV da cópia…', async () => {
    const path = '/copies/' + encodeURIComponent(copy.id) + '/check';
    const result = await readJson(await request(path, { csv: csv.value }));
    showCheck(result);
    return 'Recibo registrado. Consulte de novo para ver o estado atual.';
  }));
  startCopy(null);
  syncControls();
  void refreshStatus();
  return { refresh: refreshStatus };
}
