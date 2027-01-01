export const eveEli12 = {
  'agente-e-modelo': {
    simple: 'O modelo entende o pedido e escreve a resposta. O Eve organiza a conversa e liga o modelo aos programas que podem conferir os fatos.',
    analogy: 'Imagine uma feira de ciências. Uma pessoa entende a pergunta do visitante. Um roteiro indica onde procurar e um instrumento mede o resultado. No agente, esses papéis são do modelo, das instruções e da ferramenta.',
    boundary: 'A instrução pede que o modelo confira o resultado. O código da ferramenta valida a entrega e limita o que ela pode consultar.',
    diagram: {
      title: 'Da pergunta ao parecer',
      steps: [
        { label: 'Você pergunta', detail: 'O pedido entra pelo terminal, que é o canal desta conversa.', artifact: '“A DEMO-42 pode avançar?”' },
        { label: 'O modelo escolhe', detail: 'As instruções orientam o modelo a pedir uma checagem do candidato atual.', artifact: 'agent/instructions.md' },
        { label: 'A ferramenta confere', detail: 'O código valida a entrega e lê os registros pela CLI, a interface de linha de comando.', artifact: 'verificar_entrega({ entrega: "DEMO-42" })' },
        { label: 'O modelo responde', detail: 'O parecer cita a pendência devolvida pela ferramenta.', artifact: 'Candidato nº 3 · AC-2 pendente' },
      ],
    },
    experiment: {
      prompt: 'Você precisa responder sobre o estado atual da DEMO-42. Compare o que acontece em cada configuração.',
      options: [
        { label: 'Só instruções', result: 'O agente pode explicar os critérios. Estado atual: sem confirmação.', reason: 'O modelo leu as regras, mas não recebeu o registro de execução.', tone: 'info' },
        { label: 'Instruções e ferramenta', result: 'A ferramenta identifica AC-2 pendente no candidato nº 3.', reason: 'O modelo consulta o código que verifica as evidências e pode citar sua saída.', tone: 'good' },
        { label: 'Ferramenta indisponível', result: 'Parecer inconclusivo. A resposta informa que faltou consultar a fonte.', reason: 'Uma falha de consulta deixa o estado desconhecido.', tone: 'warn' },
      ],
    },
    examples: [
      { title: 'Triagem de bug', situation: 'Chega “o login caiu”, sem versão ou erro.', action: 'O modelo pede a versão e usa a ferramenta para localizar o erro reportado no ambiente certo.', evidence: 'Versão, horário, código de erro e link do registro.' },
      { title: 'Comparar candidatos', situation: 'Dois builds concorrem para a próxima versão.', action: 'A instrução exige o resultado verificado de cada build. A ferramenta lê os dois pelo identificador.', evidence: 'Um resultado por build, com a revisão que foi testada.' },
    ],
  },
  'sessoes-e-canais': {
    simple: 'Canal é por onde a mensagem chega. Sessão é a conversa inteira. Turno é o pedaço do trabalho feito para responder àquela mensagem.',
    analogy: 'O portão é por onde você entra na biblioteca. Sua ficha guarda os empréstimos. Cada visita acrescenta um registro à mesma ficha.',
    boundary: 'O histórico explica o que aconteceu antes. Se a entrega mudou fora da conversa, um novo turno precisa consultar os dados atuais.',
    diagram: {
      title: 'Uma conversa, duas consultas',
      steps: [
        { label: 'Canal', detail: 'O terminal envia a mensagem a uma rota do Eve. O servidor verifica a identidade.', artifact: 'Canal HTTP autenticado' },
        { label: 'Sessão', detail: 'O cliente abre uma conversa e guarda seu identificador para continuar depois.', artifact: 'client.sessions.create → sessionId' },
        { label: 'Primeiro turno', detail: 'O modelo consulta a CLI e encontra AC-2 sem evidência.', artifact: 'BLOQUEADA' },
        { label: 'Segundo turno', detail: 'Após a gravação do recibo, o cliente envia “confira de novo” na mesma sessão. A ferramenta faz outra consulta.', artifact: 'session.send → PRONTA PARA REVISÃO' },
      ],
    },
    experiment: {
      prompt: 'Um recibo de AC-2 acabou de chegar. Compare três maneiras de pedir uma nova conferência.',
      options: [
        { label: 'Reabrir a resposta antiga', result: 'A tela continua mostrando BLOQUEADA.', reason: 'Você leu um turno passado. Nenhuma ferramenta foi chamada de novo.', tone: 'info' },
        { label: 'Pedir nova consulta na mesma conversa', result: 'O mesmo sessionId tem dois turnos. O segundo encontra o recibo.', reason: 'O contexto foi mantido e o programa leu o estado atualizado.', tone: 'good' },
        { label: 'Abrir outra conversa sem citar a entrega', result: 'A pergunta “e agora?” pode exigir que você informe a entrega.', reason: 'A nova sessão começa sem o histórico daquela conversa.', tone: 'warn' },
      ],
    },
    examples: [
      { title: 'Acompanhar um incidente', situation: 'A equipe envia novidades conforme restaura o serviço.', action: 'Continue na mesma sessão e consulte as métricas a cada novo turno.', evidence: 'Mesmo sessionId e verificações com horários diferentes.' },
      { title: 'Atendimento em dois projetos', situation: 'Duas equipes perguntam pelo andamento de releases diferentes.', action: 'Use sessões separadas e confira a identidade e o projeto a cada acesso.', evidence: 'IDs de sessão distintos e registros vinculados à equipe certa.' },
    ],
  },
  'tools-e-conexoes': {
    simple: 'Ferramenta é um programa que o agente pode chamar com dados definidos. Uma conexão permite encontrar ou usar ferramentas de outro serviço.',
    analogy: 'Você pode usar o multímetro da sua bancada ou pedir ao laboratório vizinho que faça a medida. Em ambos os casos, diga qual peça medir e qual resultado espera receber.',
    boundary: 'O OpenRAG explica o procedimento com trechos de documentos. A consulta à CLI verifica se o candidato atual tem evidência válida.',
    diagram: {
      title: 'Duas fontes respondem a perguntas diferentes',
      steps: [
        { label: 'Descobrir', detail: 'MCP é um padrão para um serviço apresentar ferramentas. O Eve descobre a busca liberada na conexão OpenRAG.', artifact: 'eve__search → openrag__openrag_search' },
        { label: 'Buscar o procedimento', detail: 'A busca devolve um trecho com o cabeçalho e a regra de zero linhas de dados.', artifact: 'Runbook R42-CSV-02' },
        { label: 'Conferir a execução', detail: 'A ferramenta local consulta os recibos do candidato pelo identificador da entrega.', artifact: 'verificar_entrega → AC-2 sem recibo' },
        { label: 'Citar a fonte de cada afirmação', detail: 'O agente explica a regra pelo runbook e o veredito pela evidência do candidato.', artifact: 'Procedimento documentado · entrega BLOQUEADA' },
      ],
    },
    experiment: {
      prompt: 'O rascunho diz “aprovado”, mas AC-2 ainda não tem recibo. Observe o que cada arranjo consegue responder.',
      options: [
        { label: 'Apenas a busca MCP', result: 'O rascunho e o runbook aparecem como fontes relevantes.', reason: 'A pontuação da busca aproxima textos da pergunta. A aprovação do candidato depende do registro de execução.', tone: 'info' },
        { label: 'Busca e consulta à CLI', result: 'BLOQUEADA. Falta o recibo de AC-2 do candidato nº 3.', reason: 'O runbook explica como testar. A CLI confirma que a versão atual ainda está sem essa prova.', tone: 'good' },
        { label: 'Busca com resultado, CLI sem resposta', result: 'Procedimento encontrado. Verificação INCONCLUSIVA.', reason: 'O agente ainda tem a regra escrita, mas perdeu a fonte do estado da entrega.', tone: 'warn' },
      ],
    },
    examples: [
      { title: 'Revisão de mudança em API', situation: 'O projeto mudou um campo obrigatório da API.', action: 'Busque a regra de compatibilidade pelo MCP. Consulte o teste de contrato do commit pelo sistema de CI.', evidence: 'Trecho da regra e execução de teste com o identificador do commit.' },
      { title: 'Migração de banco', situation: 'A equipe encontrou dois procedimentos de reversão.', action: 'Busque o procedimento da versão atual. Consulte o ensaio executado em ambiente de teste.', evidence: 'Versão do procedimento, ambiente e recibo do ensaio.' },
    ],
  },
  'capacidades-e-limites': {
    simple: 'Você pode dar ao agente um procedimento, um horário para trabalhar, uma área isolada para executar código e uma pausa para pedir aprovação.',
    analogy: 'Numa oficina, a ficha ensina o passo a passo, o relógio avisa a hora de começar e o responsável libera o uso da máquina. São controles diferentes para o mesmo trabalho.',
    boundary: 'Uma aprovação permite continuar uma ação específica. Na hora de executar, o código ainda precisa conferir permissões e pré-requisitos atuais.',
    diagram: {
      title: 'Da automação à decisão humana',
      steps: [
        { label: 'Começar no momento certo', detail: 'Uma mensagem ou um agendamento inicia a tarefa. Um agendamento define quando, como toda segunda às nove.', artifact: 'Schedule · tarefa recorrente' },
        { label: 'Carregar o procedimento', detail: 'Uma skill orienta como conferir. Um subagente pode receber uma parte independente do trabalho. Um sandbox é um espaço isolado para rodar código.', artifact: 'SKILL.md · tarefa delegada · sandbox' },
        { label: 'Pedir decisão', detail: 'A política de aprovação pausa a chamada antes de executar. A pessoa vê o pedido e escolhe aprovar ou negar.', artifact: 'approval: always()' },
        { label: 'Registrar o resultado', detail: 'Um hook executa código quando ocorre um evento previsto. Ele pode guardar o resultado da revisão para consulta futura.', artifact: 'Evento do turno → registro de auditoria' },
      ],
    },
    experiment: {
      prompt: 'Compare três configurações para a ferramenta fictícia que prepara uma prévia da revisão.',
      options: [
        { label: 'Prévia só de leitura', result: 'O agente devolve a prévia imediatamente.', reason: 'A ferramenta só consulta dados e a política deixa a chamada seguir.', tone: 'info' },
        { label: 'Exigir aprovação e aprovar', result: 'O pedido fica em espera e a chamada segue depois da decisão.', reason: 'A ferramenta só entra em execução quando a política recebe a autorização.', tone: 'good' },
        { label: 'Exigir aprovação e negar', result: 'O agente vê a decisão; a chamada da ferramenta fica sem execução.', reason: 'Negar o pedido encerra aquela chamada antes do efeito.', tone: 'warn' },
      ],
    },
    examples: [
      { title: 'Revisão noturna de dependências', situation: 'Toda manhã a equipe quer ver mudanças em pacotes.', action: 'Agende uma coleta só de leitura. Use uma skill para orientar a comparação do arquivo que fixa versões.', evidence: 'Horário da coleta, versões comparadas e lista de mudanças.' },
      { title: 'Publicar notas da versão', situation: 'A equipe quer que o agente prepare e possa publicar o texto depois.', action: 'Gere a prévia, solicite aprovação e revalide o destino e o tag antes de publicar.', evidence: 'Prévia aprovada, destino conferido e registro da publicação.' },
    ],
  },
  'operacao-eve': {
    simple: 'Operar é manter o agente disponível e conferir o que ele fez. A trilha mostra a execução. Uma avaliação, ou eval, testa se ele fez o que deveria.',
    analogy: 'Um técnico pode ler o diário de bordo para entender por que um teste falhou. Outro pode repetir os mesmos testes para conferir se a correção resolveu o problema.',
    boundary: 'O texto final mostra o que o agente disse. Para comprovar uma consulta, confira sua conclusão na trilha e o resultado que ela trouxe.',
    diagram: {
      title: 'Como descobrir o que realmente aconteceu',
      steps: [
        { label: 'Executar', detail: 'O servidor roda o agente. O armazenamento durável conserva o estado de execução conforme a configuração.', artifact: 'eve build → eve start · Workflow world' },
        { label: 'Identificar a chamada', detail: 'O evento de solicitação registra a ferramenta, a entrada e o ID da chamada.', artifact: 'call.requested · callId' },
        { label: 'Conferir a conclusão', detail: 'Procure o mesmo ID no evento de conclusão e veja a saída que o agente recebeu.', artifact: 'call.settled · saída da CLI' },
        { label: 'Repetir com uma expectativa', detail: 'Uma eval repete o caso e verifica se houve consulta, citação e veredito correto.', artifact: 'AC-2 sem recibo → BLOQUEADA' },
      ],
    },
    experiment: {
      prompt: 'As três respostas dizem “BLOQUEADA”. Compare quanto dá para verificar em cada uma.',
      options: [
        { label: 'Só a mensagem', result: 'Você sabe qual frase apareceu no terminal.', reason: 'A mensagem sozinha não mostra se a ferramenta foi chamada.', tone: 'info' },
        { label: 'Mensagem com chamada concluída', result: 'A saída da CLI mostra candidato nº 3 e AC-2 pendente.', reason: 'O ID da chamada liga o pedido do agente ao resultado observado.', tone: 'good' },
        { label: 'Mensagem com chamada falha', result: 'A trilha revela que o parecer foi dado sem resposta válida da CLI.', reason: 'Uma eval deve reprovar o comportamento mesmo que a palavra BLOQUEADA apareça.', tone: 'warn' },
      ],
    },
    examples: [
      { title: 'Investigar respostas lentas', situation: 'O parecer começou a demorar no horário de pico.', action: 'Compare os eventos de modelo, busca e CLI para localizar onde o tempo cresceu.', evidence: 'Duração de cada chamada medida em execuções comparáveis.' },
      { title: 'Trocar o modelo do agente', situation: 'A equipe quer reduzir o custo mantendo a qualidade do parecer.', action: 'Rode os mesmos casos de teste com cada modelo e confira ferramenta, fonte e veredito.', evidence: 'Resultados por caso, duração e custo de cada configuração.' },
    ],
  },
};
