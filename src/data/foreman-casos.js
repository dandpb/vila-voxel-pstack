// Os sinais são fixos para que a mesma pergunta possa ser repetida sem um modelo.
export const ref = '2e26691237c1e14fcb714fa34ab1dcc0b8de88f6';
export const source = path => 'https://github.com/vercel-labs/eve-software-factory-template/blob/' + ref + '/' + path;
const bug = { type: 'bug', actionable: true, needs_clarification: false, duplicates: [] };
export const cases = [
  {
    name: '01 · Erro no CSV', title: 'O CSV vazio perde o cabeçalho',
    body: 'Sem itens, o arquivo sai em branco. Quero a linha data,equipe,acao e nenhuma linha de dados. O teste de integração deve continuar verde.',
    signals: bug,
  },
  {
    name: '02 · Relato vago', title: 'A exportação está estranha',
    body: 'Ontem funcionou. Hoje saiu diferente. Dá para arrumar?',
    signals: { ...bug, actionable: false, needs_clarification: true },
  },
  {
    name: '03 · Dúvida', title: 'O que AC-2 exige?',
    body: 'Qual é a primeira linha esperada para uma lista vazia segundo a especificação da DEMO-42?',
    signals: { ...bug, type: 'question' },
  },
  {
    name: '04 · Possível duplicata', title: 'A exportação vem em branco',
    body: 'Uma lista sem itens gera zero bytes. A busca encontrou a issue #17, que pode descrever o mesmo erro.',
    signals: { ...bug, duplicates: [17] },
  },
  {
    name: '05 · Regra externa', title: 'Como tratar o cabeçalho no CSV?',
    body: 'Confira o que a RFC 4180 diz sobre cabeçalhos. Corrija o exportador para manter data,equipe,acao e zero registros na lista vazia, como pede AC-2.',
    signals: { ...bug, needs_research: true },
  },
];

// Espelho da função pura laneFor no commit acima. A classificação que a precede é simulada.
export function route(signals) {
  if (signals.duplicates.length) return 'duplicate';
  if (signals.needs_clarification || !signals.actionable) return 'clarify';
  return signals.type === 'question' ? 'answer' : 'pipeline';
}

export const routes = {
  duplicate: 'Comparar com a issue existente',
  clarify: 'Pedir detalhes',
  answer: 'Responder à pergunta',
  pipeline: 'Iniciar a mudança',
};
export const initial = () => ({ stage: 'intake', revision: 0, evidence: 'missing' });
export function nextStage(item, state) {
  const { stage, revision, evidence } = state;
  const lane = route(item.signals);
  switch (stage) {
    case 'intake': return 'triage';
    case 'triage': return lane === 'pipeline' ? (item.signals.needs_research ? 'research' : 'analysis') : lane;
    case 'research': return 'analysis';
    case 'analysis': return 'implement';
    case 'implement': return 'review';
    case 'review':
      if (evidence === 'pass') return 'draft';
      if (evidence === 'wrong') return 'rejected';
      return revision < 2 ? 'implement' : 'stopped';
    case 'draft': return 'handoff';
    default: return 'end';
  }
}

export const steps = {
  intake: 'Entrada', triage: 'Triagem', research: 'Pesquisa', analysis: 'Plano',
  implement: 'Código', review: 'Revisão', draft: 'Rascunho', handoff: 'Pessoa',
  rejected: 'Repensar', stopped: 'Limite', answer: 'Resposta', clarify: 'Perguntas', duplicate: 'Comparação',
};
export const outcome = {
  handoff: ['O rascunho chegou à equipe', 'O PR reúne a mudança proposta, os critérios e a evidência. Uma pessoa decide se já pode seguir para revisão e, mais tarde, se será integrado.'],
  stopped: ['Duas correções e o teste ainda falha', 'O Foreman registra o bloqueio na resposta da API e para sem abrir PR. Uma pessoa pode investigar o defeito antes de autorizar outro trabalho.'],
  rejected: ['A abordagem precisa mudar', 'O revisor identificou um erro na solução proposta. O Foreman explica a rejeição e encerra sem PR. A equipe precisa rever o plano.'],
  clarify: ['O resultado é uma pergunta', 'Um ticket HTTP pode terminar com perguntas. Envie um novo pedido com as respostas e outro externalId. Em uma conversa interativa, responda na mesma conversa.'],
  duplicate: ['Um problema, um acompanhamento', 'Confirmado o mesmo defeito, o Foreman aponta a issue original. Se os erros fossem diferentes, o trabalho de implementação poderia continuar.'],
  answer: ['Dúvida resolvida', 'A especificação explica o que deve acontecer. Para descobrir o que o programa faz hoje, peça uma execução do teste na versão em análise.'],
};
export const reflections = {
  handoff: ['O que ainda falta depois de o revisor aprovar?', 'Uma pessoa avalia o rascunho, decide quando pedir revisão e só depois pode integrar a mudança.'],
  stopped: ['Por que o Foreman parou mesmo com o CI verde?', 'AC-2 continuou falhando após as duas correções permitidas. O conjunto de testes do CI não detectou a falha no CSV.'],
  rejected: ['Por que apagar um teste pode deixar o CI verde e a entrega errada?', 'O teste removido deixa de detectar a regressão. O requisito da equipe continua valendo.'],
  clarify: ['Como enviar os detalhes sem repetir o ticket anterior?', 'Crie um ticket com outro externalId e inclua a entrada, a saída observada e a esperada.'],
  duplicate: ['O que distingue uma duplicata de um reenvio HTTP?', 'Uma duplicata relata o mesmo defeito em outro pedido. Um reenvio reutiliza o mesmo identificador do mesmo sistema.'],
  answer: ['O que faltaria para afirmar que o programa já funciona?', 'Precisamos da saída do exportador e de um teste na versão em análise. A regra escrita só define o esperado.'],
};
export const decisions = {
  missing: {
    label: 'Falta o cabeçalho', verdict: 'request_changes', pass: false,
    evidence: 'CSV com 0 bytes. Esperava uma linha de cabeçalho.',
    why: 'Há um defeito corrigível. Envie a mesma branch, o plano e a evidência ao implementador. Depois, outra revisão confere a correção.',
  },
  pass: {
    label: 'Cabeçalho correto e CI verde', verdict: 'approve', pass: true,
    evidence: 'Uma linha data,equipe,acao e zero registros.',
    why: 'Os critérios foram verificados e não há bloqueios. O Foreman pode preparar o pedido de revisão.',
  },
  wrong: {
    label: 'Solução altera o requisito', verdict: 'reject', pass: false,
    evidence: 'O diff apaga o requisito AC-2 e o teste em vez de corrigir o exportador.',
    why: 'O plano perdeu o objetivo. Uma rejeição interrompe o trabalho para repensar a solução.',
  },
};
