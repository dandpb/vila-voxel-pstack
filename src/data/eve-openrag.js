export const districts = [
  {
    id: 'eve',
    name: 'Bairro Eve',
    description: 'Monte um agente que recebe pedidos, usa ferramentas e deixa uma trilha de cada decisão.',
    lessons: [
      {
        id: 'agente-e-modelo',
        title: 'Casa do agente',
        summary: 'Monte o verificador começando pelo papel do modelo, pelas instruções e pelo projeto.',
        sections: [
          {
            title: 'Modelo, agente e aplicação',
            body: 'O modelo interpreta a pergunta, escolhe chamadas e compõe a resposta. O Eve é o framework TypeScript que liga o modelo a canais, sessões, instruções e ferramentas. A aplicação define quais operações existem e com qual identidade cada uma pode rodar.',
          },
          {
            title: 'O projeto ganha forma',
            body: 'eve init cria o projeto. agent/agent.ts concentra a configuração, incluindo o modelo quando declarado. agent/instructions.md orienta o comportamento. eve dev serve ao desenvolvimento. Separe a regra “confira os recibos” da implementação da ferramenta que consulta esses recibos.',
          },
          {
            title: 'Uma instrução precisa de uma fonte',
            body: 'Oriente o modelo a usar o veredito da CLI e citar a evidência. Valide o ID da entrega dentro da ferramenta. Assim, a conversa pode aceitar variações em português enquanto o código estabiliza os dados e delimita o acesso.',
          },
        ],
        example: 'Uma pessoa pergunta “essa entrega pode avançar?”. O modelo entende o pedido e chama verificar_entrega com DEMO-42. O programa consulta o registro e devolve os critérios pendentes, o candidato e o próximo passo.',
        quiz: {
          question: 'Em que parte a lista de entregas que o verificador pode consultar deve ser validada?',
          options: ['No texto da pergunta', 'No código da ferramenta', 'No modelo de embeddings'],
          correct: 1,
          explanation: 'A ferramenta recebe e valida o identificador antes de acessar o estado. As instruções ajudam o modelo a escolher e a formular essa chamada.',
        },
        sources: [
          { label: 'Primeiros passos no Eve', url: 'https://eve.dev/docs/getting-started' },
          { label: 'Ferramentas do Eve', url: 'https://eve.dev/docs/tools' },
        ],
      },
      {
        id: 'sessoes-e-canais',
        title: 'Praça das conversas',
        summary: 'Siga uma mensagem do terminal até uma sessão e acompanhe o que acontece em cada turno.',
        sections: [
          {
            title: 'O canal recebe a mensagem',
            body: 'Um canal integra a aplicação ao terminal, HTTP ou outro meio, conforme a configuração. Ele autentica o chamador, adapta a entrada e encaminha a entrega. O Client SDK pode criar uma sessão, enviar a próxima mensagem e seguir a entrega de eventos via streaming.',
          },
          {
            title: 'Sessão, turno e execução',
            body: 'A sessão preserva a conversa. Uma mensagem inicia um turno, que pode ter várias etapas de modelo e ferramentas. A execução do Workflow SDK carrega o trabalho durável da sessão e pode mudar ao longo da vida dela. Um ID da sessão permite voltar à mesma conversa.',
          },
          {
            title: 'Histórico e estado atual',
            body: 'O histórico explica o que foi dito no turno anterior. Quando o estado da entrega muda fora do chat, uma nova chamada à CLI lê o registro atualizado. O trabalho pode continuar na mesma conversa sem perder o vínculo entre as duas respostas.',
          },
        ],
        example: 'Na trilha real do laboratório, compare o ID da sessão antes e depois de AC-2. Ele se repete. No código do cliente, Client cria a sessão, session.send envia outra pergunta e delivery.stream acompanha os eventos desse turno.',
        quiz: {
          question: 'O que explica uma resposta diferente para a mesma entrega na mesma sessão?',
          options: ['O canal cria uma nova entrega sempre que recebe mensagens', 'O histórico altera os recibos do candidato', 'O turno novo lê um estado que mudou fora do chat'],
          correct: 2,
          explanation: 'O Eve mantém o histórico da sessão e a ferramenta consulta novamente a fonte operacional no novo turno.',
        },
        sources: [
          { label: 'Canais do Eve', url: 'https://eve.dev/docs/channels' },
          { label: 'Sessões, execuções e streaming', url: 'https://eve.dev/docs/concepts/sessions-runs-and-streaming' },
          { label: 'Client SDK e autenticação', url: 'https://eve.dev/docs/guides/client' },
        ],
      },
      {
        id: 'tools-e-conexoes',
        title: 'Oficina de ferramentas',
        summary: 'Compare uma ferramenta escrita no projeto com uma ferramenta publicada por um serviço externo.',
        sections: [
          {
            title: 'Ferramentas com contratos',
            body: 'A definição de uma ferramenta traz descrição, esquema de entrada e código de execução. O Eve pode validar a entrada com Zod ou outro esquema compatível. Uma saída estruturada ajuda downstream a conferir veredito, candidato e recibos sem extrair dados de prosa.',
          },
          {
            title: 'MCP e OpenAPI',
            body: 'Uma conexão MCP descobre ferramentas anunciadas pelo servidor e permite chamar as disponíveis. Uma conexão OpenAPI expõe operações descritas pelo contrato de uma API. A configuração da conexão controla autenticação e operações permitidas. Na DEMO-42, o Eve conecta ao /mcp do OpenRAG e libera só a busca.',
          },
          {
            title: 'Duas chamadas, duas responsabilidades',
            body: 'A busca devolve trechos e origens para explicar o procedimento. A ferramenta verificar_entrega lê a CLI local de forma estruturada. Faça consultas independentes e compare as fontes por finalidade. Se a CLI falhar, o estado da entrega fica inconclusivo, mesmo com documentação disponível.',
          },
        ],
        example: 'Pergunte pelo procedimento do CSV vazio e pelo estado da DEMO-42. O Eve usa MCP para buscar o runbook e consulta a CLI para confirmar o veredito do candidato.',
        quiz: {
          question: 'Qual configuração oferece a capacidade necessária ao verificador com menor acesso?',
          options: ['Conectar ao MCP e permitir somente a ferramenta de busca', 'Permitir busca, exclusão e ingestão com a mesma credencial', 'Entregar o token ao modelo para ele escolher como usá-lo'],
          correct: 0,
          explanation: 'A lista de operações permitidas limita a exposição do serviço à capacidade usada naquele fluxo.',
        },
        sources: [
          { label: 'Conexões MCP no Eve', url: 'https://eve.dev/docs/connections/mcp' },
          { label: 'Conexões OpenAPI no Eve', url: 'https://eve.dev/docs/connections/openapi' },
          { label: 'Ferramentas do Eve', url: 'https://eve.dev/docs/tools' },
        ],
      },
      {
        id: 'capacidades-e-limites',
        title: 'Estação de automação',
        summary: 'Escolha quando usar uma skill, um subagente, um sandbox ou um gatilho agendado.',
        sections: [
          {
            title: 'Procedimentos, delegação e isolamento',
            body: 'Uma skill fornece um procedimento carregado quando a tarefa precisa dele. Um subagente recebe uma tarefa delegada e trabalha com sua própria configuração de contexto. O sandbox isola a execução de código. Use ferramentas específicas quando o fluxo só exige consultar uma entrega.',
          },
          {
            title: 'Agendamentos, hooks e capacidades dinâmicas',
            body: 'Schedules definem quando iniciar trabalho. Um hook roda após o registro de um evento previsto, como o fim de um turno. Pode registrar duração e resultado. As capacidades dinâmicas são avaliadas antes das chamadas ordinárias ao modelo. Exponha uma consulta adicional só quando a identidade autenticada e o estado permitem.',
          },
          {
            title: 'Memória, aprovações e efeitos',
            body: 'Um slot de memória dá ao agente um lugar para ler ou gravar contexto reaproveitável. Guardar o formato preferido do parecer é útil. Para o estado do candidato, consulte a CLI. Uma política de aprovação pode pausar uma chamada antes da execução. Ao aprovar, confira de novo os pré-requisitos e a identidade da ação.',
          },
        ],
        example: 'No agente descartável do guia, peça para simular a revisão. Negue uma vez e aprove em outro turno. A chamada espera sua decisão e o exercício só devolve uma prévia quando aprovada.',
        quiz: {
          question: 'Qual recurso é mais adequado para guardar o procedimento reutilizável que orienta a conferência?',
          options: ['O vetor do PDF', 'Uma skill do agente', 'Um agendamento de horário fixo'],
          correct: 1,
          explanation: 'Uma skill guarda as instruções do procedimento. Agendamentos decidem quando disparar trabalho, e embeddings servem à recuperação por similaridade.',
        },
        sources: [
          { label: 'Skills', url: 'https://eve.dev/docs/skills' },
          { label: 'Subagentes', url: 'https://eve.dev/docs/subagents' },
          { label: 'Agendamentos', url: 'https://eve.dev/docs/schedules' },
          { label: 'Sandbox', url: 'https://eve.dev/docs/sandbox' },
          { label: 'Aprovações e interação humana', url: 'https://eve.dev/docs/human-in-the-loop' },
          { label: 'Hooks e eventos', url: 'https://eve.dev/docs/guides/hooks' },
          { label: 'Capacidades dinâmicas', url: 'https://eve.dev/docs/guides/dynamic-capabilities' },
          { label: 'Slots de memória', url: 'https://eve.dev/docs/memory' },
        ],
      },
      {
        id: 'operacao-eve',
        title: 'Torre de observação',
        summary: 'Distinga persistência de sessões, trilha de execução e avaliação de comportamento.',
        sections: [
          {
            title: 'Do desenvolvimento à operação',
            body: 'O Eve pode rodar em desenvolvimento, com eve start em infraestrutura própria ou em um destino configurado como Vercel. O Workflow world define como execuções são armazenadas e retomadas. No self-host local, confirme o diretório persistente antes de reiniciar e evite compartilhar a mesma base entre instâncias concorrentes.',
          },
          {
            title: 'Eventos e diagnóstico',
            body: 'Acompanhe solicitações e conclusões de chamadas por ID para saber o que foi executado. A trilha local usada na demo registra a fonte, a saída da CLI e a resposta. Vercel Agent Runs oferece observabilidade quando a implantação está configurada para esse destino.',
          },
          {
            title: 'Avaliar melhora a confiabilidade',
            body: 'Uma eval descreve entradas e resultados esperados. Teste a chamada à ferramenta, a resposta estruturada, as citações e os estados de erro. Guarde duração e custo como medidas operacionais. Minimize a exposição de conteúdo sensível nas trilhas.',
          },
        ],
        example: 'Rode a checagem de autenticação do guia. O launcher compara 401 sem identidade e 200 com a credencial efêmera. Na trilha da eval, identifique o nome, o ID e o resultado de cada chamada.',
        quiz: {
          question: 'Que evidência confirma que o Eve realmente consultou a CLI?',
          options: ['Um evento de chamada concluída com a saída de verificar_entrega', 'Uma resposta que soa confiante', 'O OpenRAG mostrar que o runbook existe'],
          correct: 0,
          explanation: 'A trilha identifica a ferramenta chamada e o resultado que ela retornou. Isso permite avaliar o comportamento além do texto final.',
        },
        sources: [
          { label: 'Hospedar o Eve', url: 'https://eve.dev/docs/guides/deployment/self-hosting' },
          { label: 'Persistência e Workflow worlds', url: 'https://eve.dev/docs/guides/deployment/workflow-worlds' },
          { label: 'Evals do Eve', url: 'https://eve.dev/docs/evals' },
          { label: 'Vercel Agent Runs', url: 'https://vercel.com/docs/agent-runs' },
        ],
      },
    ],
  },
  {
    id: 'openrag',
    name: 'Bairro OpenRAG',
    description: 'Acompanhe um runbook da ingestão à busca e aprenda a validar se o contexto recuperado ajuda a responder.',
    lessons: [
      {
        id: 'ingestao',
        title: 'Arquivo de documentos',
        summary: 'Siga um documento desde a origem até o índice que poderá ser consultado.',
        sections: [
          {
            title: 'Entrada e extração',
            body: 'OpenRAG recebe arquivos locais ou conteúdos de fontes configuradas. Nos fluxos padrão de arquivos, Docling extrai texto e pode preservar estruturas como tabelas. OCR ajuda quando o conteúdo está em imagens ou digitalizações. Formato, legibilidade e qualidade da extração afetam o resultado.',
          },
          {
            title: 'Indexação e rastreabilidade',
            body: 'A ingestão divide o conteúdo em trechos, calcula embeddings e grava trechos, vetores e metadados no OpenSearch. Registre origem, versão e expiração pelas convenções do projeto. Em lote, confira a conclusão da tarefa e teste se um trecho esperado aparece numa busca.',
          },
          {
            title: 'Reingestão e alterações',
            body: 'Mudanças na configuração de ingestão valem para o processamento seguinte. Para atualizar material antigo com as regras novas, reingira conforme a política de versão e substituição que escolheu. Inclua no inventário o estado de cada lote e os documentos removidos.',
          },
        ],
        example: 'Na DEMO-42, foram indexados três TXT fictícios com embeddings BGE-M3 via Ollama. Em Knowledge, abra o runbook. Procure o trecho R42-CSV-02, confirme o nome da fonte e observe o modelo e as dimensões registrados.',
        quiz: {
          question: 'O que vale conferir depois que o envio de um arquivo foi aceito?',
          options: ['Se a temperatura do modelo mudou', 'Se o gate de release passou', 'Se a ingestão terminou e uma busca encontra o conteúdo esperado'],
          correct: 2,
          explanation: 'Receber o arquivo e torná-lo pesquisável são etapas diferentes. A busca de verificação confirma a presença do trecho no índice.',
        },
        sources: [
          { label: 'Ingestão de conhecimento', url: 'https://docs.openr.ag/ingestion/' },
          { label: 'Configuração de ingestão', url: 'https://docs.openr.ag/ingestion-configure/' },
          { label: 'Base de conhecimento', url: 'https://docs.openr.ag/knowledge/' },
          { label: 'Inspecionar documentos e chunks', url: 'https://docs.openr.ag/knowledge-browse/' },
        ],
      },
      {
        id: 'embeddings-e-chunks',
        title: 'Laboratório de embeddings',
        summary: 'Explore como tamanho do trecho, sobreposição e escolha de modelo afetam a recuperação.',
        sections: [
          {
            title: 'Trechos com contexto',
            body: 'Chunks pequenos podem recuperar uma cláusula precisa, mas perder a exceção que estava logo abaixo. Chunks grandes carregam mais contexto e podem trazer ruído. A sobreposição repete parte da borda para preservar a continuidade. Ajuste com perguntas e documentos representativos.',
          },
          {
            title: 'Vetores e espaços de comparação',
            body: 'Um modelo de embedding converte texto em vetor. O índice guarda os vetores dos documentos e a busca cria um vetor para a consulta. A comparação depende de um espaço de embedding compatível. Planeje reingestão quando precisar migrar os documentos a outro modelo.',
          },
          {
            title: 'Busca e geração usam etapas distintas',
            body: 'O embedding aproxima textos para recuperação. O modelo de linguagem lê os trechos e redige uma síntese. É possível usar embeddings locais e um provedor externo de geração no Eve. Verifique o destino dos trechos quando montar esse arranjo.',
          },
        ],
        example: 'A consulta “CSV sem registros” pode encontrar “retrospectiva vazia”. Se o trecho com “cabeçalho obrigatório” ficou longe da descrição do caso, ajuste a divisão e repita a avaliação.',
        quiz: {
          question: 'Um novo modelo de embeddings criou um espaço diferente. Como tratar os documentos antigos ao migrar?',
          options: ['Planejar reingestão com o modelo adotado e validar as buscas', 'Manter os vetores e comparar coordenadas como se fossem equivalentes', 'Alterar apenas o texto da mensagem do agente'],
          correct: 0,
          explanation: 'Vetores fazem sentido dentro do espaço do modelo que os gerou. Reingestão e uma bateria de buscas verificam a migração.',
        },
        sources: [
          { label: 'Modelos e divisão dos trechos', url: 'https://docs.openr.ag/ingestion-configure/' },
          { label: 'Trechos, embeddings e OpenSearch', url: 'https://docs.openr.ag/knowledge/' },
        ],
      },
      {
        id: 'recuperacao',
        title: 'Biblioteca de busca',
        summary: 'Compare relevância e atualidade ao escolher os trechos que vão para o agente.',
        sections: [
          {
            title: 'Da pergunta aos trechos candidatos',
            body: 'A busca usa o índice para recuperar trechos relevantes à pergunta. Consultas semânticas capturam aproximações de sentido. Termos identificadores como DEMO-42 e AC-2 ajudam a ancorar a busca. No uso pela API, ajuste a quantidade de resultados e filtre quando souber o recorte.',
          },
          {
            title: 'Metadados e citações',
            body: 'Use o arquivo, o trecho e, quando disponível, a página para fundamentar a explicação. Filtre fontes e tipos de documento de acordo com a tarefa. Uma pontuação alta indica relevância para a consulta. Validade operacional depende da versão, da fonte e da evidência.',
          },
          {
            title: 'Responder quando falta contexto',
            body: 'Resultados de baixa relevância podem aparecer, especialmente quando a pergunta sai do acervo. Compare cada trecho com a pergunta e sinalize ausência ou conflito de fonte. Se a pergunta combinar procedimento e estado, a consulta específica de estado continua necessária.',
          },
        ],
        example: 'Em Knowledge Filters, crie um filtro com só o runbook em Data Sources. No Chat, aplique-o em Filter e abra as fontes da resposta. Repita sem o filtro em outro chat e compare se o rascunho voltou a aparecer entre os candidatos.',
        quiz: {
          question: 'Um rascunho anterior aparece com pontuação alta. O que esse resultado permite concluir?',
          options: ['O candidato atual passou no teste', 'O texto é relevante à busca e ainda precisa de conferência de versão', 'O runbook foi substituído automaticamente'],
          correct: 1,
          explanation: 'O ranking ajuda a escolher o que ler. A origem, a versão e os registros de execução sustentam afirmações diferentes.',
        },
        sources: [
          { label: 'Filtros de conhecimento', url: 'https://docs.openr.ag/knowledge-filters/' },
          { label: 'API, SDKs e MCP do OpenRAG', url: 'https://docs.openr.ag/reference/api-sdk-overview/' },
        ],
      },
      {
        id: 'fluxos-e-conectores',
        title: 'Estação Langflow',
        summary: 'Percorra ingestão, busca e chat e escolha a forma de integrar cada operação.',
        sections: [
          {
            title: 'Fluxos para tarefas distintas',
            body: 'OpenRAG oferece fluxos no Langflow para ingestão de arquivos, ingestão de URLs e o agente de chat. A ingestão prepara o índice. O chat recupera o contexto e gera uma resposta com o modelo configurado. Examine e adapte cada fluxo no editor quando precisar mudar o processamento.',
          },
          {
            title: 'Conectores e sincronização',
            body: 'Conectores permitem trazer conteúdo de fontes suportadas, como serviços de armazenamento em nuvem. Use identidade e permissões apropriadas. Em conectores com sincronização, confira a tarefa, a atualização dos documentos e o comportamento diante de desvinculações ou remoções.',
          },
          {
            title: 'Integração com outras aplicações',
            body: 'A API e os SDKs oferecem operações programáticas. O endpoint MCP integrado usa HTTP com streaming e permite que um cliente como o Eve descubra ferramentas. Escolha a integração pelo contrato necessário e confira quais operações a versão instalada realmente expõe.',
          },
        ],
        example: 'Em um OpenRAG recém-instalado, conclua o onboarding com um modelo de chat e outro de embeddings. Confira os serviços no painel de status, ingira um arquivo fictício e só então conecte a ferramenta de busca no Eve.',
        quiz: {
          question: 'Qual fluxo responde em linguagem natural combinando a pergunta e os trechos recuperados?',
          options: ['O agente de chat', 'A ingestão de arquivos', 'O conector de armazenamento'],
          correct: 0,
          explanation: 'O chat usa recuperação e geração. A ingestão e os conectores preparam ou sincronizam o conhecimento.',
        },
        sources: [
          { label: 'Fluxos Langflow no OpenRAG', url: 'https://docs.openr.ag/agents/' },
          { label: 'Configurar conectores', url: 'https://docs.openr.ag/knowledge-connectors/' },
          { label: 'API, SDKs e MCP do OpenRAG', url: 'https://docs.openr.ag/reference/api-sdk-overview/' },
          { label: 'Onboarding e primeira busca', url: 'https://docs.openr.ag/quickstart/' },
          { label: 'Estado dos serviços', url: 'https://docs.openr.ag/manage-services/' },
        ],
      },
      {
        id: 'governanca-rag',
        title: 'Arquivo seguro',
        summary: 'Use fontes separadas por finalidade, valide acesso e mantenha a base acompanhável.',
        sections: [
          {
            title: 'Identidade, ACL e escopo',
            body: 'A instalação local pode usar um modo de acesso compartilhado. Em ambientes de equipe, escolha autenticação adequada e avalie como permissões de origem e do índice são aplicadas. Filtros servem à recuperação; valide a autorização no servidor com casos de usuário permitido e negado.',
          },
          {
            title: 'Vigência e exposição de dados',
            body: 'Classifique documentos por criticidade e versão. Mantenha runbooks vigentes fáceis de identificar e retenha o histórico conforme a política. Credenciais ficam na configuração do serviço. Observe quais trechos chegam ao modelo, aos logs e a qualquer integração externa.',
          },
          {
            title: 'Operação mensurável',
            body: 'Registre ingestões concluídas, falhas, atraso de sincronização e qualidade das buscas. Use casos com e sem resposta conhecida. Antes de trocar modelo, tamanho de chunk ou conector, compare fontes recuperadas e resultados em uma base separada.',
          },
        ],
        example: 'Numa base descartável, carregue um TXT com marcador de versão. Inspecione seus chunks, substitua por um TXT de versão nova e confira o marcador recuperado. Remova só a fonte do exercício e valide de novo a busca.',
        quiz: {
          question: 'Qual verificação demonstra a separação de acesso entre duas equipes?',
          options: ['Pedir em linguagem natural para o modelo ocultar um arquivo', 'Observar que o filtro aparece na interface', 'Consultar o mesmo documento com identidades de poderes diferentes e conferir a autorização'],
          correct: 2,
          explanation: 'A autorização precisa ser exercida e verificada com identidades reais no serviço responsável pelo acesso.',
        },
        sources: [
          { label: 'Controle de acesso à base', url: 'https://docs.openr.ag/knowledge/' },
          { label: 'Isolamento em uma implantação própria', url: 'https://docs.openr.ag/docker/' },
          { label: 'Gerenciar documentos e confirmar remoção', url: 'https://docs.openr.ag/knowledge-browse/' },
        ],
      },
    ],
  },
  {
    id: 'fabrica',
    name: 'Fábrica SDLC',
    description: 'Passe da especificação à revisão e acompanhe uma decisão baseada em evidências na DEMO-42.',
    lessons: [
      {
        id: 'mapa-sdlc',
        title: 'Portaria da fábrica',
        summary: 'Veja qual artefato cada fase entrega à fase seguinte e onde o agente se encaixa.',
        sections: [
          {
            title: 'Da intenção à entrega',
            body: 'A especificação registra intenção, plano e critérios. A construção produz um candidato. A verificação confere o comportamento esperado e grava recibos. A revisão humana registra a decisão sobre o candidato. A entrega executa os passos de publicação autorizados pelo processo.',
          },
          {
            title: 'Papel do Eve',
            body: 'O Eve entrega uma conversa que orquestra consultas do verificador. Uma ferramenta lê a CLI local para obter fase, candidato e pendências. Uma conexão MCP consulta o OpenRAG quando a pergunta precisa de procedimento. As ações de escrita podem ficar com outro papel e outra identidade.',
          },
          {
            title: 'Conhecimento útil para a fábrica',
            body: 'Runbooks, decisões de arquitetura, glossários e exemplos de teste ajudam a entender o trabalho. Estado, artefatos de build e recibos comprovam o que aconteceu em uma entrega específica. Cada fonte tem seu próprio ciclo de atualização.',
          },
        ],
        example: 'Em uma migração de API, o runbook ajuda a planejar a compatibilidade. O recibo da suíte executada no commit candidato indica se os contratos foram respeitados naquele build.',
        quiz: {
          question: 'Onde a equipe define o comportamento que o candidato precisa atender?',
          options: ['No índice de embeddings', 'Na especificação e nos critérios de aceite', 'Na resposta final do agente'],
          correct: 1,
          explanation: 'A especificação define a condição verificável. A verificação mede o candidato contra essa condição.',
        },
        sources: [
          { label: 'Ferramentas do Eve', url: 'https://eve.dev/docs/tools' },
          { label: 'Conhecimento no OpenRAG', url: 'https://docs.openr.ag/knowledge/' },
        ],
      },
      {
        id: 'criterio-e-candidato',
        title: 'Mesa de especificação',
        summary: 'Transforme uma expectativa vaga em um teste e preserve o vínculo com o candidato correto.',
        sections: [
          {
            title: 'Um critério observável',
            body: 'Na DEMO-42, AC-1 cobre o CI obrigatório. AC-2 pede que uma exportação sem itens gere um CSV com data,equipe,acao na primeira linha e zero linhas de dados. O resultado pode ser conferido por um teste que retorna sucesso ou falha.',
          },
          {
            title: 'Identidade do que foi testado',
            body: 'O candidato é a versão de trabalho registrada para conferência. O recibo associa resultado, critério e candidato. Se o candidato muda, a ferramenta confere o vínculo dos recibos. O CI verde de uma versão anterior oferece histórico.',
          },
          {
            title: 'Amostra didática e ensaio do produto',
            body: 'No laboratório, um CSV fictício permite testar o verificador do cabeçalho. Para testar o exportador real, gere o CSV a partir do próprio candidato em ambiente controlado. Guarde o artefato, a forma de reprodução e a execução no mesmo contexto da evidência.',
          },
        ],
        example: 'A dedução “o exportador funciona porque o teste de CI passou” perde a condição específica de AC-2. O teste do CSV vazio produz um resultado próprio para esse critério.',
        quiz: {
          question: 'O candidato nº 3 foi substituído pelo nº 4. Qual evidência o verificador precisa pedir?',
          options: ['O mesmo recibo do nº 3, com um nome novo', 'Um resumo do PR que cite a checagem anterior', 'Um recibo válido de AC-2 associado ao novo candidato'],
          correct: 2,
          explanation: 'O requisito continua, mas o artefato verificado mudou. A evidência deve demonstrar o comportamento da revisão em decisão.',
        },
        sources: [
          { label: 'Casos de avaliação no Eve', url: 'https://eve.dev/docs/evals' },
        ],
      },
      {
        id: 'recibo-e-gate',
        title: 'Oficina de verificação',
        summary: 'Gere o recibo que faltava, pergunte de novo no Eve e veja o veredito mudar.',
        sections: [
          {
            title: 'Antes da checagem',
            body: 'O agente consultou uma cópia isolada da DEMO-42. O candidato nº 3 tinha AC-1 aprovada e AC-2 sem recibo. A CLI apontou AC-2 como pendência, e o Eve apresentou BLOQUEADA.',
          },
          {
            title: 'Registrar o resultado',
            body: 'A CLI executou o teste do CSV fictício na cópia. O verificador confirmou o cabeçalho e zero linhas de dados. O código de saída 0 ficou registrado em evidencias/checagem-5-AC-2.json, junto do número do candidato e do critério.',
          },
          {
            title: 'Depois da checagem',
            body: 'O Eve fez uma nova consulta à CLI na mesma sessão. Com ambos os recibos válidos para o candidato nº 3, apresentou PRONTA PARA REVISÃO. A revisão humana ainda recebe a decisão de conferir e registrar o próximo passo.',
          },
        ],
        example: 'Clique em Laboratório DEMO-42 na vila. Rode o cenário com AC-2 pendente, depois registre AC-2 aprovado no simulador. Para repetir com a CLI real do laboratório SDLC, siga o caminho e os pré-requisitos do guia.',
        quiz: {
          question: 'Qual ação mudou o veredito de BLOQUEADA para PRONTA PARA REVISÃO?',
          options: ['Executar AC-2 e registrar o recibo válido para o candidato nº 3', 'Indexar uma cópia nova do runbook', 'Reenviar uma mensagem afirmando que o CSV estava correto'],
          correct: 0,
          explanation: 'O gate passou a ter a evidência que faltava. A segunda consulta do Eve refletiu a mudança registrada pela CLI.',
        },
        sources: [
          { label: 'Sessões, execuções e streaming', url: 'https://eve.dev/docs/concepts/sessions-runs-and-streaming' },
        ],
      },
      {
        id: 'conflito-e-frescor',
        title: 'Sala de revisão',
        summary: 'Investigue fontes conflitantes e aprenda a reportar ausência, falha e desatualização.',
        sections: [
          {
            title: 'Fonte relevante pode estar antiga',
            body: 'O rascunho antigo da DEMO-42 alegava aprovação. A busca o encontrou porque ele tratava da entrega. A CLI mostrou a ausência de AC-2 para o candidato atual. Cite os dois dados com suas origens e decida pelo registro operacional.',
          },
          {
            title: 'Pendência, falha e indisponibilidade',
            body: 'Um teste pendente ainda precisa de evidência válida. Um teste falho tem resultado registrado de reprovação. Um recibo de outro candidato fica desatualizado. Se a CLI estiver indisponível, informe que o estado é inconclusivo e o motivo observado.',
          },
          {
            title: 'Recuperação depois de um conflito',
            body: 'Identifique versão, autor ou origem do documento. Procure o runbook vigente e confira o candidato corrente na CLI. Quando o objetivo incluir reexecutar um teste, gere novo recibo na raiz correta. Use aprovação humana para as ações que exigem decisão.',
          },
        ],
        example: 'O runbook mostra a regra, o rascunho explica por que alguém mencionou aprovação e o recibo vincula um resultado ao candidato presente.',
        quiz: {
          question: 'A CLI fica indisponível e a busca encontra um rascunho que alega aprovação. O que informar?',
          options: ['PRONTA PARA REVISÃO com base no rascunho', 'INCONCLUSIVA, com a indisponibilidade da fonte operacional', 'BLOQUEADA porque o teste de AC-2 falhou'],
          correct: 1,
          explanation: 'A verificação não produziu estado atual. O relato do rascunho pode ser citado como contexto com a ressalva de origem.',
        },
        sources: [
          { label: 'Controle humano no Eve', url: 'https://eve.dev/docs/human-in-the-loop' },
          { label: 'Filtros de fonte do OpenRAG', url: 'https://docs.openr.ag/knowledge-filters/' },
        ],
      },
      {
        id: 'piloto-e-evals',
        title: 'Centro de operações',
        summary: 'Planeje uma adoção pequena e mensurável a partir dos resultados do laboratório.',
        sections: [
          {
            title: 'Comece com leitura e escopo pequeno',
            body: 'Escolha uma entrega fictícia e faça a ferramenta ler apenas suas consultas autorizadas. Registre qual raiz ou ambiente a chamada usa. Comece com alguns documentos bem escolhidos e valide cada fonte indexada antes de ampliar o acervo.',
          },
          {
            title: 'Monte a avaliação de referência',
            body: 'Inclua critério ausente, teste falho, candidato trocado, texto conflitante, busca sem cobertura e ferramenta indisponível. Em uma execução normal, verifique se o Eve consulta as fontes certas e reporta os dados da CLI. Teste também a recuperação e o ranking sem depender da prosa do modelo.',
          },
          {
            title: 'Acompanhe o piloto em produção',
            body: 'Compare tempo de revisão, erros de veredito, latência, custo e qualidade das fontes com o fluxo manual. Versione configuração e casos de teste. Defina quem avalia divergências, quem pode ampliar permissões e como desativar a integração se a operação degradar.',
          },
        ],
        example: 'Pilote um verificador de PR de migração com runbook versionado, consulta de evidência por commit e medição de vereditos corretos. Após o piloto, a equipe escolhe se estende a abordagem a hotfixes ou mudanças de contrato.',
        quiz: {
          question: 'Qual métrica revela melhor um problema que a fluência da resposta pode esconder?',
          options: ['A quantidade de palavras na resposta do agente', 'O número total de documentos no índice', 'A proporção de vereditos que concordam com o estado validado, por tipo de cenário'],
          correct: 2,
          explanation: 'Esse indicador conecta a avaliação ao trabalho da fábrica e ajuda a localizar quais cenários ainda geram erros.',
        },
        sources: [
          { label: 'Evals do Eve', url: 'https://eve.dev/docs/evals' },
          { label: 'Vercel Agent Runs', url: 'https://vercel.com/docs/agent-runs' },
          { label: 'Monitoramento da ingestão', url: 'https://docs.openr.ag/ingestion/#monitor-ingestion' },
        ],
      },
    ],
  },
];
