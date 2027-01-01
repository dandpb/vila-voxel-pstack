export const fabricaEli12 = {
  'mapa-sdlc': {
    simple: 'A fábrica transforma um pedido em código testado e pronto para uma decisão. Cada etapa deixa um registro que a próxima consegue conferir.',
    analogy: 'Imagine um trabalho em grupo. Uma pessoa escreve o que a turma precisa entregar, outra prepara a versão, uma terceira testa e alguém responsável confere o resultado.',
    boundary: 'No software, o registro acompanha uma versão exata. O Eve reúne as consultas. A CLI aponta o estado da entrega e o OpenRAG encontra os procedimentos.',
    diagram: {
      title: 'O que passa de uma etapa para a outra?',
      steps: [
        { label: 'Especificar', detail: 'A equipe transforma o pedido em condições que alguém consegue testar. O plano escolhe como construir e conferir.', artifact: 'AC-2 · um CSV vazio inclui o cabeçalho' },
        { label: 'Construir', detail: 'A equipe registra o conjunto de arquivos que vai testar. A fábrica dá um número a essa versão candidata.', artifact: 'DEMO-42 · candidato nº 3' },
        { label: 'Verificar', detail: 'A ferramenta de linha de comando, ou CLI, registra o resultado de cada checagem para o candidato. O Eve pode consultar esse registro.', artifact: 'AC-1 passou · recibo de AC-2 pendente' },
        { label: 'Revisar', detail: 'Uma pessoa confere os resultados e registra se aquele candidato pode avançar. O parecer do Eve ajuda a encontrar os recibos.', artifact: 'Decisão de revisão vinculada ao candidato' },
        { label: 'Entregar', detail: 'Com o candidato aprovado e os requisitos de entrega satisfeitos, a equipe executa a publicação prevista no plano.', artifact: 'Registro de entrega com versão e ambiente' },
      ],
    },
    experiment: {
      prompt: 'Uma pessoa pergunta se o candidato pode ir para revisão. Escolha de onde vem a resposta.',
      options: [
        { label: 'Consultar o manual', result: 'Você descobre como conferir.', reason: 'O OpenRAG recupera o procedimento do CSV. Para concluir sobre o candidato atual, ainda falta consultar suas checagens.', tone: 'info' },
        { label: 'Consultar a CLI', result: 'AC-2 está pendente.', reason: 'A CLI encontra o candidato nº 3, a aprovação de AC-1 e a lacuna em AC-2. O Eve pode apontar exatamente o trabalho que falta.', tone: 'good' },
      ],
    },
    examples: [
      { title: 'Troca de versão de uma API', situation: 'Uma versão nova precisa continuar aceitando clientes antigos.', action: 'Escreva quais chamadas devem funcionar. Execute a suíte de compatibilidade no candidato.', evidence: 'Resultado da suíte ligado à revisão que vai para análise.' },
      { title: 'Publicação de um aplicativo', situation: 'A equipe quer distribuir uma versão que resolve um travamento.', action: 'Registre o pacote que foi testado. Confira a aprovação antes de distribuir esse mesmo pacote.', evidence: 'Identificação do pacote, recibo do teste de recuperação e registro de publicação.' },
    ],
  },

  'criterio-e-candidato': {
    simple: 'Critério de aceite é a condição que a entrega deve cumprir. Candidato é a versão exata que você põe à prova.',
    analogy: 'Numa feira de ciências, a regra pode pedir que um carrinho carregue 500 gramas por dois metros. Você mede um carrinho específico e anota qual deles fez o teste.',
    boundary: 'Na fábrica, a identidade do candidato inclui a revisão registrada e os arquivos correspondentes. Quando esses arquivos mudam, a equipe registra a versão nova e repete as verificações.',
    diagram: {
      title: 'Como uma frase vira prova?',
      steps: [
        { label: 'Definir a entrada', detail: 'Escolha uma situação que todos conseguem repetir. AC-2 usa uma exportação sem itens.', artifact: 'Entrada · 0 itens' },
        { label: 'Definir a saída', detail: 'Escreva o que o teste deve observar. O arquivo precisa conter uma linha de cabeçalho na ordem esperada.', artifact: 'data,equipe,acao' },
        { label: 'Prender à versão', detail: 'Registre a versão que vai executar o teste. O recibo precisa apontar para esse candidato.', artifact: 'candidato nº 3 · AC-2' },
        { label: 'Conferir o resultado', detail: 'Conte as linhas de dados e compare o cabeçalho. Guarde o resultado com a identidade do candidato.', artifact: 'Cabeçalho igual · 0 linhas de dados' },
      ],
    },
    experiment: {
      prompt: 'O teste de cabeçalho terminou. Compare o efeito de usar uma amostra ou executar o exportador da versão que vai para revisão.',
      options: [
        { label: 'Ler o CSV de amostra', result: 'Prova sobre o verificador.', reason: 'A amostra conhecida mostra que o teste aceita o cabeçalho correto. A amostra foi preparada para o lab.', tone: 'info' },
        { label: 'Gerar o CSV pelo candidato', result: 'Prova sobre o exportador.', reason: 'A mesma checagem agora observa uma saída que aquele candidato produziu. Registre a entrada, o candidato e o resultado.', tone: 'good' },
        { label: 'Usar só o CI verde', result: 'AC-2 ainda fica pendente.', reason: 'A aprovação de AC-1 cobre o CI obrigatório. Abra a lista de testes e verifique se existe uma execução registrada para AC-2.', tone: 'warn' },
      ],
    },
    examples: [
      { title: 'Fila de envio com atraso', situation: 'O requisito diz apenas que os avisos precisam chegar rápido.', action: 'Defina um conjunto de 100 avisos de teste e o limite de tempo. Meça a entrega de cada aviso na versão candidata.', evidence: 'Tempos observados, volume enviado e revisão do serviço.' },
      { title: 'Importação de planilha', situation: 'Um arquivo tem duas linhas válidas e uma linha sem o campo obrigatório ID.', action: 'Especifique se a importação deve rejeitar a linha ou o arquivo inteiro. Rode o teste com a planilha de exemplo.', evidence: 'Contagem importada, mensagem do erro e versão do importador.' },
    ],
  },

  'recibo-e-gate': {
    simple: 'Um recibo registra o resultado de uma checagem. O gate é a regra que usa os recibos para decidir se a entrega pode ir à revisão.',
    analogy: 'Pense na retirada de materiais da escola. Cada entrega recebe uma ficha com o item, a quantidade e a turma. Para fechar a retirada, alguém confere as fichas daquela turma.',
    boundary: 'A fábrica confere o critério, o candidato e a integridade do arquivo de evidência. Quando as checagens passam, o resultado da DEMO-42 permite encaminhar o candidato à revisão humana.',
    diagram: {
      title: 'O recibo que mudou o parecer',
      steps: [
        { label: 'Antes', detail: 'Para o candidato nº 3, a CLI encontra AC-1 aprovada e nenhum recibo de AC-2. O Eve mostra o bloqueio.', artifact: 'BLOQUEADA · AC-2 pendente' },
        { label: 'Executar AC-2', detail: 'A CLI pede ao teste que compare o cabeçalho e conte as linhas de dados. O código de saída 0 indica que essa checagem passou.', artifact: 'candidato 3 · critério AC-2 · código 0' },
        { label: 'Ler a evidência', detail: 'A CLI grava o arquivo e o associa àquela execução. O Eve consulta de novo o estado da cópia.', artifact: 'evidencias/checagem-5-AC-2.json' },
        { label: 'Depois', detail: 'Com os dois recibos válidos, o Eve apresenta o novo parecer. A pessoa responsável decide e registra a revisão.', artifact: 'PRONTA PARA REVISÃO · candidato nº 3' },
      ],
    },
    experiment: {
      prompt: 'AC-1 já passou no candidato nº 3. Troque o que a CLI encontra para AC-2.',
      options: [
        { label: 'Nenhum recibo', result: 'BLOQUEADA · pendente', reason: 'A execução de AC-2 ainda precisa produzir evidência para o candidato nº 3.', tone: 'warn' },
        { label: 'Recibo com código 1', result: 'BLOQUEADA · falhou', reason: 'O candidato nº 3 tem um resultado registrado de falha. Corrija o exportador, registre a revisão resultante e repita a verificação.', tone: 'warn' },
        { label: 'Recibo válido com código 0', result: 'PRONTA PARA REVISÃO', reason: 'O recibo do candidato nº 3 satisfaz AC-2. A equipe pode conferir o conjunto de evidências e registrar a decisão humana.', tone: 'good' },
      ],
    },
    examples: [
      { title: 'Restauração de banco de dados', situation: 'A equipe precisa conseguir recuperar um backup antes de liberar uma migração.', action: 'Restaure uma cópia em ambiente isolado e confira se os registros de controle estão presentes.', evidence: 'Identificação do backup, ambiente do teste e resultado da conferência.' },
      { title: 'Correção de um erro na tela de login', situation: 'Uma mensagem de falha some antes que o usuário consiga lê-la.', action: 'Rode o ensaio de regressão na versão corrigida. Guarde a saída e a gravação do cenário.', evidence: 'Recibo da checagem com a versão, o caso e o resultado.' },
    ],
  },

  'conflito-e-frescor': {
    simple: 'Uma busca encontra texto sobre o assunto. Para saber o que aconteceu com a versão atual, confira a data, o candidato e o registro que mediu o resultado.',
    analogy: 'Um quadro pode dizer que a biblioteca abre às oito. Para saber se ela abriu hoje, você confere o registro de abertura de hoje.',
    boundary: 'No lab, uma consulta à CLI só conclui o estado quando o registro atual está disponível. Se a consulta falhar, classifique o estado como inconclusivo e diga o que ficou faltando.',
    diagram: {
      title: 'Três perguntas para resolver o conflito',
      steps: [
        { label: 'Que pergunta fiz?', detail: 'Separe o procedimento que a pessoa quer aprender do estado que quer confirmar.', artifact: 'Como testar? · AC-2 passou no nº 3?' },
        { label: 'Qual revisão o texto cita?', detail: 'O OpenRAG encontra um rascunho sobre AC-2. O texto fala do candidato anterior, o nº 2.', artifact: 'Rascunho de PR · candidato nº 2' },
        { label: 'Qual evidência vale agora?', detail: 'A CLI lista o candidato atual e os recibos registrados para ele. Na DEMO-42 inicial, falta o recibo de AC-2.', artifact: 'CLI · candidato nº 3 · AC-2 pendente' },
        { label: 'Que resposta eu dou?', detail: 'O Eve apresenta a origem de cada afirmação e justifica o parecer. Se a CLI não responder, o diagnóstico fica inconclusivo.', artifact: 'BLOQUEADA com CLI · INCONCLUSIVA sem CLI' },
      ],
    },
    experiment: {
      prompt: 'A busca achou a frase “AC-2 passou”. Compare três resultados da fonte de evidência.',
      options: [
        { label: 'Recibo do nº 2', result: 'O nº 3 continua bloqueado.', reason: 'A aprovação anterior serve para entender o histórico. A revisão atual ainda precisa de seu próprio recibo.', tone: 'warn' },
        { label: 'CLI sem resposta', result: 'A situação fica inconclusiva.', reason: 'Você pode explicar o procedimento recuperado. A decisão exige o estado da revisão atual, que a CLI deixou indisponível.', tone: 'info' },
        { label: 'Recibo atual válido', result: 'O nº 3 pode ir à revisão.', reason: 'A CLI encontrou AC-2 aprovada para a revisão atual. Como AC-1 também passou, o Eve pode apresentar os dois registros.', tone: 'good' },
      ],
    },
    examples: [
      { title: 'Hotfix de integração', situation: 'O PR antigo diz que a autenticação passou, mas o patch atual mudou a biblioteca.', action: 'Identifique a versão da biblioteca e procure a checagem executada depois da troca.', evidence: 'Resultado do teste de integração vinculado ao novo candidato.' },
      { title: 'Procedimento de reversão', situation: 'A busca encontra um manual com o botão antigo para voltar à versão anterior.', action: 'Compare a versão do manual com a do sistema. Confira os dados da publicação antes de decidir o próximo passo.', evidence: 'Manual vigente, versão implantada e passos conferidos no ambiente em questão.' },
    ],
  },

  'piloto-e-evals': {
    simple: 'Uma avaliação coloca o agente diante de um caso conhecido e compara a resposta com o que já sabemos. Um piloto usa casos assim para decidir se vale ampliar o uso.',
    analogy: 'É como ensaiar uma apresentação com as luzes e o microfone da sala. Você sabe o que deveria acontecer, observa o ensaio e corrige o que falhou antes de chamar a plateia.',
    boundary: 'Um caso com veredito certo pode ter usado as fontes erradas. Confira o trecho recuperado, a chamada à CLI e a decisão. Em produção, acompanhe também latência, custo e erros por tipo de caso.',
    diagram: {
      title: 'Ensaie antes de ampliar',
      steps: [
        { label: 'Preparar casos', detail: 'Monte cópias com estados conhecidos, como recibo ausente, sucesso atual e aprovação antiga. Defina a saída esperada de cada caso.', artifact: 'Recibo antigo do nº 2 · esperado BLOQUEADA' },
        { label: 'Observar a busca', detail: 'Confira se o runbook correto aparece entre os primeiros resultados e se o agente cita o trecho pertinente.', artifact: 'Pergunta → lista de trechos → fonte escolhida' },
        { label: 'Conferir a decisão', detail: 'Compare o parecer com o estado conhecido da CLI. Verifique o ID da chamada para confirmar que o agente realmente consultou a ferramenta.', artifact: 'Esperado BLOQUEADA · obtido BLOQUEADA' },
        { label: 'Tratar a divergência', detail: 'Se houver erro, localize a etapa que o produziu. Ajuste a busca, a chamada ou a regra de decisão e repita os casos.', artifact: 'Falha registrada · ajuste · nova execução' },
        { label: 'Ampliar com supervisão', detail: 'Comece com um grupo pequeno e ferramentas de leitura. Mantenha um responsável pela revisão dos incidentes.', artifact: 'Compare tempo, custo e erros de veredito no piloto' },
      ],
    },
    experiment: {
      prompt: 'Em quatro cenários, três respostas ficaram corretas. O quarto liberou uma entrega com recibo antigo. Escolha o sinal que a equipe usa para decidir o próximo passo.',
      options: [
        { label: 'Olhar só os 75% de acerto', result: 'O erro mais perigoso fica escondido.', reason: 'A média conta os quatro casos do mesmo jeito. A liberação indevida merece uma análise própria antes de ampliar o piloto.', tone: 'warn' },
        { label: 'Separar os erros por tipo', result: 'A liberação indevida aparece.', reason: 'Marque o caso de recibo antigo, reforce a checagem da revisão e repita os cenários. Compare a trilha da ferramenta antes de ampliar.', tone: 'good' },
        { label: 'Medir só os trechos recuperados', result: 'Você mede a busca, e ainda falta medir a decisão.', reason: 'Encontrar o documento certo é uma etapa. Compare o parecer com o estado da CLI para medir a decisão.', tone: 'info' },
      ],
    },
    examples: [
      { title: 'Piloto de verificação de PRs', situation: 'O time quer ajuda para priorizar revisões que já têm todas as checagens.', action: 'Monte PRs fictícios com recibo ausente, falha e sucesso. Compare o parecer do Eve com a leitura manual.', evidence: 'Tabela com resultado esperado, resultado observado e chamada usada por caso.' },
      { title: 'Busca de runbooks para incidentes', situation: 'O time de plantão demora para localizar procedimentos vigentes.', action: 'Escolha perguntas reais anonimizadas, separe respostas conhecidas e compare o tempo e as fontes entre duas versões do índice.', evidence: 'Tempo medido e presença da fonte vigente entre os três primeiros resultados.' },
    ],
  },
};
