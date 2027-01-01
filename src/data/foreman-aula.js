import { routes, route, decisions } from './foreman-casos.js';

const ac1 = 'AC-1 · CI verde.';
const ac2 = 'AC-2 · Lista vazia gera data,equipe,acao e zero registros.';
const control = 'agent/instructions.ts#L72-L110';
const schemas = 'agent/lib/stations/schemas.ts';

export function lessonFor(item, state, externalId) {
  const lane = route(item.signals);
  const review = decisions[state.evidence];
  const fix = state.revision > 0;
  const limit = state.revision === 2 && state.evidence === 'missing';
  const lessons = {
    intake: {
      role: 'Canal HTTP', title: 'Dois envios, quantos pedidos?',
      text: 'O sistema enviou um pedido pela internet. O canal aceitou o trabalho (HTTP 202) e criou uma sessão. A conexão caiu. O mesmo sistema enviou tudo outra vez, com o mesmo identificador externo (externalId).',
      signal: 'POST /intake/v1/tickets', sample: { externalId, title: item.title, body: item.body },
      question: 'Quantos trabalhos devem existir depois da repetição?',
      options: { two: 'Dois, pois houve dois envios', one: 'Um, ligado à mesma sessão' },
      correct: 'one', hint: 'O canal usa a identidade do sistema que chamou a API e o identificador externo. Os dois permaneceram iguais.',
      why: 'O segundo envio recupera o ticket e devolve HTTP 200 com duplicate: true. Isso se chama idempotência. A triagem ainda vai procurar pedidos parecidos de outras origens.',
      path: 'agent/channels/intake.ts#L197-L285',
    },
    triage: {
      role: 'Foreman · triage_work_item', title: 'Qual caminho o pedido deve seguir?',
      text: 'Um modelo lê o pedido. Ele estima se há uma ação possível (actionable), se faltam detalhes (needs_clarification) e se há relatos parecidos (duplicates). A função laneFor combina esses sinais com o tipo do pedido (type).',
      signal: 'Sinais da triagem', sample: item.signals,
      question: 'Escolha o próximo passo do Foreman.',
      options: routes, correct: lane,
      hint: 'Primeiro confira se há uma issue parecida. Depois veja se faltam dados. Em seguida, diferencie uma pergunta de uma mudança.',
      why: {
        pipeline: item.signals.needs_research ? 'A mudança está clara. A referência a uma norma exige pesquisa antes de planejar.' : 'O defeito e o comportamento esperado estão claros. A próxima estação planeja os testes e os critérios de aceite.',
        answer: 'O usuário quer descobrir uma regra. O agente precisa localizar a fonte e explicar o que leu.',
        duplicate: 'A busca encontrou o relato #17 no GitHub. É preciso comparar os dois relatos antes de afirmar que são o mesmo problema.',
        clarify: 'Faltam um exemplo de entrada, o resultado visto e o esperado. O classificador ajuda a preparar perguntas.',
      }[lane],
      path: 'agent/lib/triage/decisions.ts#L274-L287',
    },
    clarify: {
      role: 'Classificador · run_classifier', title: 'Transforme a dúvida em um teste',
      text: 'O relato “saiu diferente” pode significar colunas trocadas, arquivo vazio ou erro de download. Uma pergunta precisa economiza uma implementação errada.',
      signal: 'Resultado parcial', sample: { needs_clarification: true, questions: ['Qual entrada reproduz o erro?'] },
      question: 'Qual resposta permitiria escrever um teste?',
      options: { vague: 'Melhore a exportação o quanto puder.', exact: 'Com zero itens, recebi zero bytes. Espero só a linha data,equipe,acao.' },
      correct: 'exact', hint: 'Procure uma entrada, o que saiu e o que deveria sair.',
      why: 'Agora conseguimos alimentar o exportador com uma lista vazia e comparar o arquivo produzido com uma linha conhecida.',
      path: 'agent/tools/run_classifier.ts',
    },
    duplicate: {
      role: 'Foreman · comparação', title: 'Os relatos apontam para o mesmo erro?',
      text: 'O Foreman lê o relato #17 inteiro. Cada equipe enviou o pedido com um identificador diferente, mas as duas podem ter encontrado o mesmo erro.',
      signal: 'Issue #17 · exemplo', sample: { entrada: 'Zero itens', resultado: 'Zero bytes', esperado: 'Somente o cabeçalho' },
      question: 'Como tratar estes dois relatos?',
      options: { match: 'Apontar o caso original e explicar a coincidência', retry: 'Descartar como repetição automática de HTTP' },
      correct: 'match', hint: 'Os identificadores de envio são diferentes. Compare os passos e o resultado.',
      why: 'Os sintomas e os passos coincidem. Como o pedido veio pela API, a resposta final indica o link do relato #17. Não há uma nova issue no GitHub para fechar ou comentar.',
      path: 'agent/channels/intake.ts#L80-L89', extraPath: 'agent/lib/github/approval.ts#L75-L93',
    },
    answer: {
      role: 'Foreman · resposta', title: 'O que a fonte permite afirmar?',
      text: 'O Foreman encontra o critério no repositório da equipe. Ainda não consultou uma execução do exportador.',
      signal: 'Especificação fictícia', sample: { requisito: ac2 },
      question: 'Qual resposta está sustentada pelo documento?',
      options: { result: 'O teste passou nesta versão.', rule: 'O arquivo precisa manter data,equipe,acao.' },
      correct: 'rule', hint: 'Você tem o texto do requisito. Que evidência precisaria para falar do resultado?',
      why: 'A regra está documentada. Para afirmar que a versão cumpre a regra, procure o resultado de um teste ligado a essa versão.',
      path: control,
    },
    research: {
      role: 'Pesquisador · run_researcher', title: 'A regra veio de onde?',
      text: 'O pesquisador traz fontes verificáveis e registra lacunas. A seção 2 da RFC 4180 descreve o cabeçalho como opcional. Na DEMO-42 a equipe o exige.',
      signal: 'Trecho da pesquisa', sample: { summary: 'Cabeçalho opcional na RFC.', gaps: ['A norma, sozinha, não define o contrato da DEMO-42.'], artifact_id: null },
      question: 'Por qual motivo devemos manter o cabeçalho?',
      options: { rfc: 'A RFC obriga todo CSV a começar pelos nomes.', local: 'O contrato AC-2 da equipe exige esse formato.' },
      correct: 'local', hint: 'Leia a palavra “opcional” e compare com o requisito do pedido.',
      why: 'A pesquisa traz um fato externo. A decisão sobre o produto vem da especificação da equipe. Ambas seguem para o analista.',
      path: 'agent/tools/run_researcher.ts', extra: ['Ler a RFC 4180, seção 2', 'https://www.rfc-editor.org/rfc/rfc4180.html#section-2'],
    },
    analysis: {
      role: 'Analista · run_analyst', title: 'Como saberemos que funcionou?',
      text: 'O analista inspeciona uma cópia do repositório. Ele prepara um plano e critérios que outra pessoa consegue verificar. Um relatório longo pode ficar guardado como artefato privado.',
      signal: 'Trecho do plano', sample: { acceptance_criteria: [ac1, ac2], test_strategy: 'Rodar a integração contínua (CI) e comparar a saída do exportador para uma lista vazia.', artifact_id: null },
      question: 'Qual teste detecta o erro do pedido?',
      options: { file: 'Ver se o arquivo existe', csv: 'Conferir o cabeçalho e contar as linhas de dados' },
      correct: 'csv', hint: 'Um arquivo de zero bytes também existe. O que falta conferir dentro dele?',
      why: 'O critério é observável. O analista passa o pedido e o plano por um contrato de dados. O próximo agente recebe apenas o contexto enviado a ele.',
      path: 'agent/tools/run_analyst.ts', extraPath: schemas,
    },
    implement: {
      role: 'Implementador · run_implementer', title: fix ? 'Corrija na mesma branch' : 'Onde fica a mudança?',
      text: fix ? 'O implementador recebe o pedido, o plano, o nome da branch e a falha observada. Ele ajusta a saída, atualiza a branch e registra os comandos executados.' : 'O implementador trabalha em uma cópia isolada. Uma branch é uma linha de trabalho separada. O CI reúne as verificações automáticas do projeto.',
      signal: fix ? 'Correção ' + state.revision + ' de 2' : 'Relatório do implementador',
      sample: { branch: 'factory/demo-42', pushed: true, verification: [{ command: 'pnpm test', result: 'Testes existentes passaram.' }] },
      question: 'Os testes existentes ficaram verdes. E agora?',
      options: { review: 'Enviar a branch e o relatório ao revisor', merge: 'Integrar direto na branch principal' },
      correct: 'review', hint: 'O teste que já existia pode não cobrir a entrada vazia.',
      why: 'O revisor abre uma cópia independente, compara o código alterado com o original e verifica cada critério. Ele pode descobrir algo que a suíte deixou passar.',
      path: 'agent/tools/run_implementer.ts', extraPath: 'agent/subagents/implementer/instructions.md',
    },
    review: {
      role: 'Revisor · run_reviewer', title: fix ? 'Revisão após a correção ' + state.revision : 'O CI passou. E o CSV vazio?',
      text: 'O revisor verifica a diferença de código, o diff, e repete o teste com zero itens. Troque a evidência para descobrir como um único resultado muda o destino da entrega.',
      signal: 'Resultado por critério', sample: { criteria_results: [
        { criterion: ac1, pass: true, evidence: 'As verificações automáticas passaram.' },
        { criterion: ac2, pass: review.pass, evidence: review.evidence },
      ] },
      question: 'Qual parecer combina com a evidência?',
      options: { approve: 'Aprovar', request_changes: 'Pedir correções', reject: 'Rejeitar a abordagem' },
      correct: review.verdict, hint: 'Confira se a mudança passou, se há uma falha corrigível ou se ela abandonou o objetivo do pedido.',
      why: limit ? 'O defeito continua após duas correções. As instruções mandam parar e relatar o que falta.' : review.why,
      path: 'agent/subagents/reviewer/instructions.md', extraPath: control,
    },
    draft: {
      role: 'Foreman · entrega', title: 'Quem decide integrar o código?',
      text: 'O revisor aprovou a solução. Um pull request (PR) reúne a proposta de mudança e as provas para a equipe avaliar. A execução deste ticket é autônoma.',
      signal: 'Parecer recebido', sample: { verdict: 'approve', blocking_findings: [] },
      question: 'Qual ação o Foreman pode realizar agora?',
      options: { ready: 'Marcar pronto automaticamente', draft: 'Abrir um PR em rascunho', merge: 'Fazer o merge' },
      correct: 'draft', hint: 'O coordenador pode preparar a proposta. A decisão final é humana.',
      why: 'A política permite o rascunho. Marcar como pronto exige autorização em uma conversa acompanhada. A ferramenta do coordenador não oferece merge.',
      path: 'agent/lib/github/approval.ts#L107-L188', extraPath: control,
    },
  };
  return lessons[state.stage];
}
