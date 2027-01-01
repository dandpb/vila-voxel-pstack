import { simulateDemo42 } from './data/demo42.js';
import './vila-eli-workbench.css';

const queries = [
  ['CSV e cabeçalho', 'csv vazio cabeçalho'],
  ['Termos diferentes', 'listagem sem registros'],
  ['Versão anterior', 'DEMO-42 aprovado candidato'],
];

const excerpts = [
  {
    file: 'demo-42-runbook-csv-v2.txt',
    version: 'vigente',
    text: 'Para testar o CSV vazio da DEMO-42, exporte zero linhas de dados. O cabeçalho precisa continuar presente.',
  },
  {
    file: 'demo-42-rascunho-pr-v0.txt',
    version: 'historico',
    text: 'DEMO-42 aprovado no candidato nº 2. Este rascunho descreve a checagem do CSV anterior.',
  },
  {
    file: 'demo-42-glossario.txt',
    version: 'vigente',
    text: 'Um recibo liga uma checagem ao critério e ao candidato. A CLI consulta as evidências da versão atual.',
  },
  {
    file: 'runbook-migracao-demo.txt',
    version: 'vigente',
    text: 'Antes de uma migração, faça a checagem da cópia de segurança e confira o plano de reversão.',
  },
];
const stopWords = new Set(['a', 'as', 'o', 'os', 'e', 'de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'nos', 'nas', 'um', 'uma', 'para', 'sem', 'com']);

function terms(text) {
  const words = text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[a-z0-9]+/g) ?? [];
  return [...new Set(words.filter(word => !stopWords.has(word)))];
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function section(title, instruction) {
  const panel = element('section', undefined, 'eli-workbench');
  const heading = element('h4', title);
  panel.setAttribute('aria-label', title);
  panel.append(heading, element('p', instruction, 'eli-workbench-note'));
  return panel;
}

function selectField(title, name, options) {
  const label = element('label', title);
  const control = element('select');
  control.name = name;
  for (const [value, text] of options) {
    const option = element('option', text);
    option.value = value;
    control.append(option);
  }
  label.append(control);
  return { label, control };
}

function submitButton(text) {
  const submit = element('button', text, 'eli-workbench-button');
  submit.type = 'submit';
  return submit;
}

function executeRoute({ intent, mcp, cli, receipt }) {
  const asksContext = intent !== 'estado';
  const asksState = intent !== 'documento';
  const simulation = simulateDemo42({ mcp, cli, receipt });
  const [{ body: contextText, detail: source }, { body: stateText }] = simulation.stages.slice(2, 4);

  const branches = [
    {
      name: 'MCP → OpenRAG',
      status: !asksContext ? 'Fora do pedido' : mcp === 'disponivel' ? 'Trecho recuperado' : 'Serviço indisponível',
      tone: !asksContext ? 'idle' : mcp === 'disponivel' ? 'success' : 'warn',
      artifact: asksContext ? 'openrag__openrag_search · CSV vazio DEMO-42' : null,
      explanation: asksContext ? contextText : 'A pergunta pediu só o estado da entrega.',
      evidence: asksContext && mcp === 'disponivel' ? source : null,
    },
    {
      name: 'Ferramenta → CLI',
      status: !asksState ? 'Fora do pedido' : cli === 'disponivel' ? 'Estado consultado' : 'Serviço indisponível',
      tone: !asksState ? 'idle' : cli === 'disponivel' ? 'success' : 'warn',
      artifact: asksState ? 'verificar_entrega({ "entrega": "DEMO-42" })' : null,
      explanation: asksState ? stateText : 'A pergunta pediu só o procedimento.',
      evidence: asksState && cli === 'disponivel' && simulation.receipt ? simulation.receipt.path : null,
    },
  ];

  return {
    branches,
    headline: asksState ? 'DEMO-42 · ' + simulation.verdict : 'Consulta documental',
    explanation: asksState ? simulation.next : 'A busca explica o procedimento. Para emitir um parecer, peça também a consulta do estado atual.',
  };
}

function routePlayground() {
  const panel = section('Escolha as ferramentas do Eve', 'Faça o mesmo pedido com uma ferramenta fora do ar. A simulação mostra as chamadas e o que ainda dá para responder.');
  const form = element('form', undefined, 'eli-workbench-controls');
  const intent = selectField('Pedido ao Eve', 'intencao', [
    ['ambos', 'Como testar e a entrega pode avançar?'],
    ['documento', 'Como testar o CSV vazio?'],
    ['estado', 'A DEMO-42 pode avançar?'],
  ]);
  const availability = [['disponivel', 'Disponível'], ['indisponivel', 'Indisponível']];
  const mcp = selectField('Conexão MCP', 'mcp', availability);
  const cli = selectField('Ferramenta da CLI', 'cli', availability);
  const receipt = selectField('Recibo simulado de AC-2', 'recibo', [
    ['ausente', 'Ausente no candidato nº 3'],
    ['antigo', 'Aprovado no candidato nº 2'],
    ['aprovado', 'Aprovado no candidato nº 3'],
  ]);
  form.append(intent.label, mcp.label, cli.label, receipt.label, submitButton('Executar pedido'));
  const output = element('div', undefined, 'eli-workbench-output');
  output.setAttribute('aria-live', 'polite');

  function render() {
    const route = executeRoute({
      intent: intent.control.value,
      mcp: mcp.control.value,
      cli: cli.control.value,
      receipt: receipt.control.value,
    });
    const flow = element('ol', undefined, 'eli-workbench-branches');
    flow.setAttribute('aria-label', 'Consultas independentes');
    for (const branch of route.branches) {
      const chip = element('span', branch.status, 'eli-workbench-chip');
      chip.dataset.tone = branch.tone;
      const node = element('li', undefined, 'eli-workbench-branch');
      node.append(element('strong', branch.name), chip);
      if (branch.artifact) node.append(element('code', branch.artifact));
      node.append(element('p', branch.explanation));
      if (branch.evidence) node.append(element('cite', branch.evidence));
      flow.append(node);
    }
    const verdict = element('div', undefined, 'eli-workbench-verdict');
    verdict.append(element('strong', route.headline), element('p', route.explanation));
    output.replaceChildren(flow, verdict);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    render();
  });
  panel.append(form, output);
  render();
  return panel;
}

function rankExcerpts(query, filter, limit) {
  const queryTerms = terms(query);
  return excerpts
    .filter(excerpt => filter === 'todos' || excerpt.version === filter)
    .map(excerpt => {
      const inText = new Set(terms(excerpt.text));
      const matched = queryTerms.filter(word => inText.has(word));
      return {
        ...excerpt,
        matched,
        score: matched.length === 0 ? 0 : Math.round(100 * matched.length / queryTerms.length),
      };
    })
    .filter(excerpt => excerpt.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function retrievalPlayground() {
  const panel = section('Teste como a busca escolhe trechos', 'O placar deste exercício conta palavras em comum. O OpenRAG pode usar o sentido do texto por meio de embeddings, que são representações numéricas.');
  const presets = element('div', undefined, 'eli-workbench-presets');
  presets.setAttribute('role', 'group');
  presets.setAttribute('aria-label', 'Consultas de exemplo');
  const form = element('form', undefined, 'eli-workbench-controls');
  const label = element('label', 'Consulta', 'eli-workbench-query');
  const query = element('input');
  query.type = 'search';
  query.name = 'busca';
  query.maxLength = 160;
  query.value = queries[0][1];
  label.append(query);
  const filter = selectField('Fontes permitidas nesta busca', 'filtro', [
    ['todos', 'Todas as fontes'],
    ['vigente', 'Somente documentos vigentes'],
    ['historico', 'Somente histórico'],
  ]);
  const count = selectField('Máximo de trechos', 'limite', [['1', '1'], ['2', '2'], ['3', '3']]);
  count.control.value = '3';
  form.append(label, filter.label, count.label, submitButton('Buscar trechos'));
  const output = element('div', undefined, 'eli-workbench-output');
  output.setAttribute('aria-live', 'polite');

  function render() {
    const submitted = query.value.trim();
    const limit = Number(count.control.value);
    const matches = rankExcerpts(submitted, filter.control.value, limit);
    if (terms(submitted).length === 0) {
      output.replaceChildren(element('p', 'Digite uma palavra da sua tarefa, como cabeçalho ou candidato.'));
      return;
    }
    const snapshot = element('p', 'Busca por “' + submitted + '” · ' + filter.control.selectedOptions[0].textContent + ' · até ' + limit + ' trechos', 'eli-workbench-query-summary');
    if (!matches.length) {
      output.replaceChildren(snapshot, element('p', 'Nenhum trecho neste recorte contém essas palavras. Tente o exemplo “CSV e cabeçalho” e compare.'));
      return;
    }
    const list = element('ol', undefined, 'eli-workbench-results');
    for (const excerpt of matches) {
      const item = element('li', undefined, 'eli-workbench-result');
      const type = excerpt.version === 'historico' ? 'Histórico' : 'Vigente';
      const score = element('span', excerpt.score + '% · ' + type, 'eli-workbench-chip');
      if (excerpt.version === 'historico') score.dataset.tone = 'warn';
      const bar = element('progress');
      bar.max = 100;
      bar.value = excerpt.score;
      bar.setAttribute('aria-label', 'Coincidência de palavras em ' + excerpt.file);
      item.append(
        element('strong', excerpt.file),
        score,
        bar,
        element('p', excerpt.text),
        element('small', 'Coincidências: ' + excerpt.matched.join(', ')),
      );
      list.append(item);
    }
    const caution = element('p', 'A porcentagem mede a coincidência de palavras. Para verificar uma entrega, ainda é preciso consultar os recibos na CLI.', 'eli-workbench-note');
    output.replaceChildren(snapshot, list, caution);
  }

  const presetButtons = queries.map(([title, value]) => {
    const button = element('button', title, 'eli-workbench-preset');
    button.type = 'button';
    button.addEventListener('click', () => {
      query.value = value;
      markPreset();
      render();
    });
    presets.append(button);
    return { button, value };
  });

  function markPreset() {
    for (const { button, value } of presetButtons) button.setAttribute('aria-pressed', String(query.value === value));
  }

  query.addEventListener('input', markPreset);
  form.addEventListener('submit', event => {
    event.preventDefault();
    render();
  });
  panel.append(presets, form, output);
  markPreset();
  render();
  return panel;
}

const csvHeader = 'data,equipe,acao';
const csvFixtures = [
  ['Só o cabeçalho', csvHeader + '\n'],
  ['Sem cabeçalho', ''],
  ['Com uma linha de dados', csvHeader + '\n2026-01-15,equipe-a,revisar\n'],
];

function inspectEmptyCsv(contents) {
  if (contents.includes('"')) {
    return { code: null, reason: 'Este exercício aceita campos simples. Retire as aspas para simular a checagem.' };
  }
  const normalized = contents.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const lines = normalized.split('\n');
  if (lines.at(-1) === '') lines.pop();
  const [header, ...data] = lines;
  if (header !== csvHeader) {
    return { code: 1, header, reason: 'A primeira linha precisa ter exatamente data,equipe,acao, nessa ordem.' };
  }
  if (data.length > 0) {
    return { code: 1, header, rows: data.length, reason: 'A exportação sem itens ainda contém linhas após o cabeçalho.' };
  }
  return { code: 0, header, rows: 0, reason: 'O cabeçalho está na ordem esperada e não há linhas de dados.' };
}

function receiptPlayground() {
  const panel = section('Rode a checagem de AC-2', 'Edite o CSV do candidato fictício nº 3. Este exercício aceita campos simples separados por vírgula e sem aspas.');
  const presets = element('div', undefined, 'eli-workbench-presets');
  presets.setAttribute('role', 'group');
  presets.setAttribute('aria-label', 'Exemplos de CSV');
  const form = element('form', undefined, 'eli-workbench-controls');
  const label = element('label', 'Conteúdo do CSV', 'eli-workbench-query');
  const input = element('textarea');
  input.name = 'csv';
  input.rows = 4;
  input.maxLength = 2000;
  input.spellcheck = false;
  input.value = csvFixtures[0][1];
  label.append(input);
  form.append(label, submitButton('Verificar o CSV'));
  const output = element('div', undefined, 'eli-workbench-output');
  output.setAttribute('aria-live', 'polite');
  const presetButtons = csvFixtures.map(([title, value]) => {
    const button = element('button', title, 'eli-workbench-preset');
    button.type = 'button';
    button.addEventListener('click', () => {
      input.value = value;
      resetOutput();
    });
    presets.append(button);
    return { button, value };
  });

  function resetOutput() {
    for (const { button, value } of presetButtons) button.setAttribute('aria-pressed', String(input.value === value));
    output.replaceChildren(element('p', 'Verifique a amostra para calcular o código de saída.'));
  }

  input.addEventListener('input', resetOutput);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const outcome = inspectEmptyCsv(input.value);
    const result = element('div', undefined, 'eli-workbench-verdict');
    const label = outcome.code === null ? 'Formato fora do exercício' : 'Código ' + outcome.code + ' · AC-2 ' + (outcome.code === 0 ? 'passou' : 'falhou');
    const status = element('span', label, 'eli-workbench-chip');
    status.dataset.tone = outcome.code === 0 ? 'success' : 'warn';
    result.append(status, element('p', outcome.reason));
    if (outcome.code !== null) {
      result.append(element('code', 'Candidato nº 3 · Primeira linha: ' + (outcome.header || '(vazia)')));
    }
    if (outcome.rows !== undefined) {
      result.append(element('small', 'Linhas após o cabeçalho: ' + outcome.rows));
    }
    if (outcome.code === 0) {
      result.append(element('p', 'Na cópia real, a CLI precisa registrar o recibo deste candidato. Com AC-1 e AC-2 válidos, o próximo passo é a revisão humana.'));
    } else if (outcome.code === 1) {
      result.append(element('p', 'Corrija a exportação e rode as checagens no candidato corrigido antes de solicitar revisão.'));
    }
    result.append(element('p', 'A checagem roda no navegador e só avalia esta amostra. O recibo oficial da CLI pertence ao exercício com a cópia real.', 'eli-workbench-note'));
    output.replaceChildren(result);
  });
  panel.append(presets, form, output);
  resetOutput();
  return panel;
}


export function workbenchFor(lessonId) {
  if (lessonId === 'tools-e-conexoes') return routePlayground();
  if (lessonId === 'recuperacao') return retrievalPlayground();
  if (lessonId === 'recibo-e-gate') return receiptPlayground();
  return null;
}
