const candidate = 3;
const previousCandidate = 2;
const ac1 = 'evidencias/checagem-4-AC-1.json';
const ac2 = 'evidencias/checagem-5-AC-2.json';

export const demo42Defaults = {
  document: 'vigente',
  mcp: 'disponivel',
  cli: 'disponivel',
  receipt: 'ausente',
};

export const demo42Options = {
  document: [
    { value: 'vigente', label: 'Runbook vigente' },
    { value: 'rascunho', label: 'Rascunho do candidato anterior' },
    { value: 'sem-contexto', label: 'Nenhum trecho pertinente' },
  ],
  mcp: [
    { value: 'disponivel', label: 'Disponível' },
    { value: 'indisponivel', label: 'Indisponível' },
  ],
  cli: [
    { value: 'disponivel', label: 'Disponível' },
    { value: 'indisponivel', label: 'Indisponível' },
  ],
  receipt: [
    { value: 'ausente', label: 'Sem recibo de AC-2' },
    { value: 'falhou', label: 'AC-2 falhou no candidato nº 3' },
    { value: 'aprovado', label: 'AC-2 passou no candidato nº 3' },
    { value: 'antigo', label: 'AC-2 passou no candidato nº 2' },
  ],
};

const documents = {
  vigente: {
    body: 'O runbook vigente descreve AC-2. A exportação sem itens deve preservar a linha de cabeçalho e gerar zero linhas de dados.',
    detail: 'demo-42-runbook-csv-v2.txt · R42-CSV-02 · data,equipe,acao',
  },
  rascunho: {
    body: 'O rascunho afirma que AC-2 passou para o candidato nº 2. A CLI ainda precisa conferir a evidência do candidato nº 3.',
    detail: 'demo-42-rascunho-pr-v0.txt · candidato nº 2',
  },
  'sem-contexto': {
    body: 'A busca terminou e os trechos recuperados não esclarecem o procedimento do CSV. O agente informa a lacuna e consulta a CLI.',
    detail: 'Busca respondida · nenhum trecho pertinente',
  },
};

const searchUnavailable = {
  body: 'O Eve ficou sem acesso aos trechos neste turno. A consulta de evidências pode seguir se a CLI estiver disponível.',
  detail: 'Sem resposta do OpenRAG para esta chamada',
};

const decisions = {
  ausente: {
    verdict: 'BLOQUEADA',
    body: 'AC-1 passou no candidato nº 3. AC-2 continua pendente até existir um recibo válido para essa revisão.',
    detail: ac1,
    next: 'Rodar a checagem da exportação com zero itens e registrar o recibo de AC-2 para o candidato nº 3.',
    receipt: null,
  },
  falhou: {
    verdict: 'BLOQUEADA',
    body: 'O recibo de AC-2 pertence ao candidato nº 3 e registra uma falha. Neste cenário, o CSV ficou sem a linha de cabeçalho.',
    detail: `${ac2} · código 1`,
    next: 'Corrigir a exportação, registrar o candidato corrigido e refazer as checagens para a revisão resultante.',
    receipt: { candidate, code: 1, path: ac2 },
  },
  aprovado: {
    verdict: 'PRONTA PARA REVISÃO',
    body: 'AC-1 e AC-2 têm recibos válidos para o candidato nº 3. O verificador encontrou data,equipe,acao e zero linhas de dados.',
    detail: `${ac2} · código 0`,
    next: 'A pessoa responsável pode conferir os recibos e registrar a decisão com revisar demo-42.',
    receipt: { candidate, code: 0, path: ac2 },
  },
  antigo: {
    verdict: 'BLOQUEADA',
    body: 'O recibo de AC-2 tem código 0 e pertence ao candidato nº 2. Ainda falta evidência vinculada ao candidato nº 3.',
    detail: `${ac2} · candidato nº 2 · código 0`,
    next: 'Rodar AC-2 no candidato nº 3 e registrar um recibo dessa revisão.',
    receipt: { candidate: previousCandidate, code: 0, path: ac2 },
  },
};

const unavailable = {
  verdict: 'INCONCLUSIVA',
  body: 'A CLI ficou indisponível. O Eve comunica a falha de consulta e preserva o gate até a evidência poder ser verificada.',
  detail: 'verificar_entrega · sem retorno da CLI',
  next: 'Restabelecer a CLI e consultar o candidato nº 3 antes de encaminhar a entrega.',
  receipt: null,
};

export function canRecordDemo42Receipt({ cli, receipt }) {
  return cli === 'disponivel' && (receipt === 'ausente' || receipt === 'antigo');
}

export function simulateDemo42({
  document = demo42Defaults.document,
  mcp = demo42Defaults.mcp,
  cli = demo42Defaults.cli,
  receipt = demo42Defaults.receipt,
} = {}) {
  const mcpAvailable = mcp === 'disponivel';
  const context = mcpAvailable ? documents[document] : searchUnavailable;
  const decision = cli === 'disponivel' ? decisions[receipt] : unavailable;

  return {
    verdict: decision.verdict,
    next: decision.next,
    receipt: decision.receipt,
    stages: [
      {
        id: 'eve',
        title: 'Eve recebe o pedido',
        body: 'O agente divide o turno em duas consultas. Uma procura o procedimento de AC-2 e a outra confere o estado da entrega.',
        detail: 'O que a DEMO-42 precisa para ir à revisão?',
      },
      {
        id: 'mcp',
        title: mcpAvailable ? 'MCP encaminha a busca' : 'MCP indisponível',
        body: mcpAvailable
          ? 'O Eve aciona a ferramenta de busca exposta pelo servidor MCP do OpenRAG.'
          : 'A ferramenta de busca está indisponível. O Eve registra a falha dessa chamada e segue com a consulta à CLI.',
        detail: 'openrag__openrag_search · consulta documental',
      },
      { id: 'openrag', title: mcpAvailable ? 'OpenRAG responde à busca' : 'Busca no OpenRAG sem resposta', ...context },
      { id: 'cli', title: cli === 'disponivel' ? 'A CLI confere a evidência' : 'Consulta à CLI inconclusiva', body: decision.body, detail: decision.detail },
      {
        id: 'review',
        title: 'O Eve informa o próximo passo',
        body: decision.next,
        detail: `DEMO-42 — ${decision.verdict}`,
      },
    ],
  };
}
