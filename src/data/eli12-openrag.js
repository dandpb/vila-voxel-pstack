export const openragEli12 = {
  ingestao: {
    simple: 'Ingerir é preparar um arquivo para a busca. O OpenRAG lê o conteúdo, divide em trechos e guarda cada trecho com o nome da fonte.',
    analogy: 'Imagine uma biblioteca que faz fichas para cada página útil. Depois, você pode pedir a ficha sobre um assunto e saber de qual livro ela veio.',
    boundary: 'No OpenRAG, o sistema calcula um vetor para cada trecho. Essa lista de números ajuda a localizar textos com sentidos próximos.',
    diagram: {
      title: 'Do arquivo enviado ao trecho encontrado',
      steps: [
        {
          label: 'Receber o arquivo',
          detail: 'O serviço aceita o arquivo e começa a processá-lo. O resultado precisa ficar pesquisável antes de servir ao agente.',
          artifact: 'Entrada · demo-42-runbook-csv-v2.txt',
        },
        {
          label: 'Extrair o conteúdo',
          detail: 'Docling pode recuperar o texto e a estrutura de documentos. Em páginas digitalizadas, OCR identifica letras onde só existem pixels.',
          artifact: 'Texto extraído · preservar o cabeçalho no CSV vazio',
        },
        {
          label: 'Separar em trechos',
          detail: 'O divisor guarda partes do texto como unidades de busca. Cabeçalho e exceções devem ficar próximos o suficiente para aparecer no mesmo contexto.',
          artifact: 'Trecho de controle · R42-CSV-02',
        },
        {
          label: 'Indexar no OpenSearch',
          detail: 'O índice guarda os trechos, seus vetores e informações que identificam a fonte. Cada trecho pode aparecer sozinho em uma busca.',
          artifact: 'Entrada no índice · trecho + vetor + arquivo',
        },
        {
          label: 'Conferir na busca',
          detail: 'Observe a conclusão da ingestão e pesquise uma frase cujo trecho você conhece. Abra o resultado e confira a origem.',
          artifact: 'Consulta · preservar o cabeçalho → runbook v2',
        },
      ],
    },
    experiment: {
      prompt: 'Você enviou um PDF de homologação em que as páginas são fotos. Compare três maneiras de avançar.',
      options: [
        {
          label: 'Começar a usar após o envio',
          result: 'O arquivo foi recebido. A busca ainda pode vir vazia.',
          reason: 'Use a conclusão do processamento e a recuperação de uma frase conhecida como critérios de prontidão.',
          tone: 'warn',
        },
        {
          label: 'Ativar OCR e inspecionar',
          result: 'O trecho da regra pode ficar pesquisável.',
          reason: 'OCR transforma imagens em caracteres. Confira campos e tabelas no resultado porque a leitura pode produzir erros.',
          tone: 'good',
        },
        {
          label: 'Trocar o extrator e consultar a versão já indexada',
          result: 'A consulta ainda usa os trechos produzidos com a configuração anterior.',
          reason: 'A nova configuração vale para a próxima ingestão. Reprocesse o documento que precisa da mudança e valide o novo trecho.',
          tone: 'info',
        },
      ],
    },
    examples: [
      {
        title: 'Homologação com planilha em PDF',
        situation: 'O limite permitido muda por ambiente e está em uma tabela do documento.',
        action: 'Ingira o documento e faça uma pergunta que obrigue a comparar homologação e produção.',
        evidence: 'O trecho recuperado preserva o nome do ambiente junto do limite correspondente.',
      },
      {
        title: 'Runbook atualizado após um incidente',
        situation: 'A equipe revisou a ordem de recuperação do serviço após uma queda.',
        action: 'Indexe a versão aprovada com a data ou versão na fonte. Pesquise o primeiro passo exigido.',
        evidence: 'O resultado aponta para a versão nova e cita o primeiro passo correto.',
      },
    ],
  },
  'embeddings-e-chunks': {
    simple: 'Um trecho é um pedaço do texto. Um embedding é uma lista de números calculada a partir desse pedaço. A busca compara a pergunta com os trechos.',
    analogy: 'Pense num mapa em que frases sobre assuntos parecidos ficam próximas. Duas frases podem chegar à mesma região usando palavras diferentes.',
    boundary: 'Os pontos do mapa são calculados por um modelo. A distância ajuda a escolher o que ler. A regra completa continua no texto original e a validade pode depender da versão.',
    diagram: {
      title: 'Como uma pergunta encontra um trecho parecido',
      steps: [
        {
          label: 'Recortar o texto',
          detail: 'A divisão define quanto contexto acompanha uma instrução. Sobreposição repete parte da borda para manter a frase ou a exceção junto da regra.',
          artifact: 'Trecho · um CSV vazio deve preservar a linha de cabeçalho',
        },
        {
          label: 'Calcular o vetor do trecho',
          detail: 'O modelo de embeddings transforma o texto num ponto em um espaço numérico. O índice associa esse ponto à fonte.',
          artifact: 'Índice · trecho A ↔ vetor A',
        },
        {
          label: 'Calcular o vetor da pergunta',
          detail: 'A consulta passa por um modelo compatível com o espaço dos trechos. “Exportação sem registros” pode cair perto de “CSV vazio”.',
          artifact: 'Consulta · exportação sem registros',
        },
        {
          label: 'Ler o texto dos vizinhos',
          detail: 'A busca devolve os trechos candidatos. Quem usa o resultado confere se a regra, a exceção e a versão estão presentes.',
          artifact: 'Fonte candidata · runbook da DEMO-42',
        },
      ],
    },
    experiment: {
      prompt: 'O runbook tem a regra em uma linha e a exceção para relatórios antigos logo abaixo. Escolha como dividir o conteúdo.',
      options: [
        {
          label: 'Usar trechos curtos, com bordas rígidas',
          result: 'A busca pode achar a regra e deixar a exceção no trecho vizinho.',
          reason: 'Trechos pequenos costumam ser precisos, mas a linha de corte pode separar partes que precisam ser lidas juntas.',
          tone: 'warn',
        },
        {
          label: 'Fazer a borda repetir algumas linhas',
          result: 'A exceção tem mais chances de vir no mesmo trecho que a regra.',
          reason: 'A sobreposição mantém parte do contexto na divisão. Confira se o ganho compensa a repetição e o tamanho do índice.',
          tone: 'good',
        },
        {
          label: 'Colocar o capítulo inteiro em um trecho',
          result: 'Vêm mais regras e exceções de uma vez.',
          reason: 'Isso preserva a vizinhança, mas inclui partes de pouco interesse. Rode consultas representativas antes de escolher.',
          tone: 'info',
        },
      ],
    },
    examples: [
      {
        title: 'Versão mínima de uma API',
        situation: 'Uma nota diz “ativado a partir da 3.2” na linha seguinte à operação.',
        action: 'Compare divisões do documento com uma pergunta que exija tanto a operação quanto a versão.',
        evidence: 'O mesmo trecho traz a operação e a condição “a partir da 3.2”.',
      },
      {
        title: 'Migração do modelo de busca',
        situation: 'A equipe quer trocar o modelo de embeddings para melhorar a recuperação em português.',
        action: 'Reingira uma amostra em um índice separado e compare os resultados das mesmas perguntas.',
        evidence: 'O índice usa vetores do modelo escolhido e os trechos corretos sobem na lista em uma amostra de avaliação.',
      },
    ],
  },
  recuperacao: {
    simple: 'Recuperar é escolher quais trechos vão ajudar a responder. O OpenRAG busca, pode aplicar filtros e devolve o texto encontrado com a fonte.',
    analogy: 'É como pesquisar em uma estante. Primeiro você escolhe a coleção, depois abre os livros que parecem responder à pergunta.',
    boundary: 'O ranking mede relevância dentro da busca. Um rascunho pode estar no topo e ainda ser antigo. Use a origem e a versão para decidir quanto ele sustenta.',
    diagram: {
      title: 'Da pergunta até a fonte que sustenta a resposta',
      steps: [
        {
          label: 'Definir a consulta',
          detail: 'Use a pergunta em linguagem comum e inclua identificadores que importam, como código do critério, componente ou versão.',
          artifact: 'Consulta · o que AC-2 pede para um CSV vazio na DEMO-42?',
        },
        {
          label: 'Recortar o acervo',
          detail: 'Um filtro pode apontar para fontes específicas. Esse recorte ajuda regras antigas e projetos parecidos a ficarem fora do resultado.',
          artifact: 'Fonte selecionada · runbook v2',
        },
        {
          label: 'Inspecionar os resultados',
          detail: 'Leia os trechos recuperados e confira de onde vieram. Pontue na avaliação se o trecho certo ficou entre os primeiros.',
          artifact: 'Resultado esperado · R42-CSV-02 + nome do arquivo',
        },
        {
          label: 'Citar ou admitir a lacuna',
          detail: 'Se a fonte cobre a pergunta, cite o trecho relevante. Se o acervo não contém o procedimento, diga que faltou contexto. Consulte a CLI se a pergunta inclui o estado do teste.',
          artifact: 'Contexto · cabeçalho exigido | estado · consulte a CLI',
        },
      ],
    },
    experiment: {
      prompt: 'Busque o procedimento vigente da DEMO-42 em um acervo com um runbook e um rascunho antigo. Experimente recortes diferentes.',
      options: [
        {
          label: 'Buscar em todo o acervo',
          result: 'O rascunho pode subir na lista junto do runbook.',
          reason: 'Os dois usam termos parecidos. Compare versão e origem antes de citar e confirme o estado do teste na fonte operacional.',
          tone: 'info',
        },
        {
          label: 'Buscar só no runbook vigente',
          result: 'O resultado fica restrito a trechos da fonte escolhida.',
          reason: 'O filtro reduz a competição de documentos antigos. A consulta ainda pode vir vazia se o conteúdo não estiver na fonte selecionada.',
          tone: 'good',
        },
        {
          label: 'Buscar a regra para um formato sem documentação',
          result: 'Os trechos mais próximos podem continuar falando de CSV.',
          reason: 'Um resultado próximo pode tratar de outro assunto. Registre a lacuna e peça a fonte adequada para responder ao novo caso.',
          tone: 'warn',
        },
      ],
    },
    examples: [
      {
        title: 'Triagem de um erro de integração',
        situation: 'O log contém ECONNRESET, mas várias páginas falam sobre falhas de conexão.',
        action: 'Inclua o código do erro e restrinja a busca aos runbooks do serviço afetado.',
        evidence: 'O trecho contém o mesmo sintoma e identifica qual serviço e ação ele descreve.',
      },
      {
        title: 'Mudança em um contrato de API',
        situation: 'Há guias v2 e v3 para o mesmo endpoint.',
        action: 'Aplique o recorte da versão do cliente, pesquise a mudança e peça que a resposta cite o documento.',
        evidence: 'O resultado mostra o parâmetro da versão correta e a referência usada em cada afirmação.',
      },
    ],
  },
  'fluxos-e-conectores': {
    simple: 'Um conector acompanha uma fonte de documentos. Um fluxo liga as etapas que transformam arquivos em índice ou usam esse índice para responder.',
    analogy: 'Pense em duas bancadas de trabalho. Uma recebe materiais e os organiza. A outra pega só o necessário quando chega um pedido.',
    boundary: 'Langflow permite inspecionar e adaptar fluxos do OpenRAG. Eve também pode pedir só os trechos via MCP e escrever a resposta em sua própria sessão.',
    diagram: {
      title: 'Dois caminhos para um mesmo índice',
      steps: [
        {
          label: 'Escolher a origem',
          detail: 'Uma fonte pode vir de envio manual, URL ou conector configurado. Com sincronização, acompanhe quando uma mudança foi processada.',
          artifact: 'Origem · pasta de runbooks aprovada',
        },
        {
          label: 'Executar a ingestão',
          detail: 'O fluxo recebe o documento, extrai e divide o conteúdo, calcula vetores e atualiza o índice. Esse caminho prepara as próximas buscas.',
          artifact: 'Fluxo de ingestão · documento → trechos no índice',
        },
        {
          label: 'Escolher quem responde',
          detail: 'No Chat do OpenRAG, o fluxo de chat pode buscar e gerar a resposta. No Eve, a ferramenta MCP pode retornar apenas trechos para o agente usar.',
          artifact: 'Chat do OpenRAG · busca + geração | MCP · retorno de trechos',
        },
        {
          label: 'Correlacionar o retorno',
          detail: 'Confira se o resultado da busca traz a versão esperada. No Eve, compare a chamada documental e o resultado separado da CLI.',
          artifact: 'Rastro · arquivos recuperados + recibo do candidato',
        },
      ],
    },
    experiment: {
      prompt: 'O time precisa manter os runbooks disponíveis e dar ao Eve somente o contexto da verificação. Compare três operações.',
      options: [
        {
          label: 'Atualizar os runbooks da base',
          result: 'Os documentos novos passam pelo fluxo de ingestão.',
          reason: 'A curadoria prepara a base. Em fonte sincronizada, confirme quando o processamento terminou e teste a versão que ficou pesquisável.',
          tone: 'info',
        },
        {
          label: 'Perguntar pelo Chat do OpenRAG',
          result: 'O fluxo de chat pode recuperar trechos e devolver uma resposta própria.',
          reason: 'Esse caminho serve ao uso direto do OpenRAG e ajuda a inspecionar as fontes de uma pergunta.',
          tone: 'info',
        },
        {
          label: 'Expor só a busca MCP ao Eve',
          result: 'O Eve lê trechos e pode consultar a CLI em outra chamada.',
          reason: 'A separação permite conferir a fonte documental e o estado de uma entrega sem dar ao verificador operações de curadoria.',
          tone: 'good',
        },
      ],
    },
    examples: [
      {
        title: 'Runbooks mantidos por várias equipes',
        situation: 'O acervo muda com frequência e a revisão dos documentos cabe aos seus mantenedores.',
        action: 'Configure uma fonte própria para runbooks, acompanhe a sincronização e teste com uma pergunta de controle.',
        evidence: 'A alteração aprovada aparece entre os trechos e o nome da fonte acompanha o retorno.',
      },
      {
        title: 'Assistente de revisão de PR',
        situation: 'O agente precisa da intenção de arquitetura e do resultado atual da pipeline.',
        action: 'Use MCP para obter o trecho da decisão arquitetural e uma ferramenta independente para consultar a execução do PR.',
        evidence: 'A trilha mostra as duas operações e o parecer cita documentos e resultados de testes separadamente.',
      },
    ],
  },
  'governanca-rag': {
    simple: 'Governança é decidir quais documentos entram, quem pode consultá-los e como verificar se continuam vigentes.',
    analogy: 'Uma estante pode ter placas para ajudar a encontrar livros e chaves para separar acervos restritos. Escolher a coleção e receber permissão são decisões diferentes.',
    boundary: 'O filtro ajuda a compor a consulta. A aplicação precisa conferir a identidade e as permissões no serviço que devolve os trechos.',
    diagram: {
      title: 'Da identidade ao trecho autorizado',
      steps: [
        {
          label: 'Identificar o solicitante',
          detail: 'Antes de enviar documentos ao agente, saiba qual identidade fez o pedido e quais permissões o serviço aplica.',
          artifact: 'Solicitante de teste · equipe de suporte',
        },
        {
          label: 'Restringir as fontes autorizadas',
          detail: 'Em um ambiente de equipe, use o controle de acesso configurado para limitar o conteúdo recuperável. Verifique quais permissões o conector e o índice conservam.',
          artifact: 'Regra do exercício · acervo de suporte autorizado',
        },
        {
          label: 'Buscar dentro do recorte',
          detail: 'Sobre o conteúdo permitido, aplique o recorte que melhora a consulta, como versão vigente ou serviço específico.',
          artifact: 'Recorte · runbooks vigentes de produção',
        },
        {
          label: 'Controlar o que sai',
          detail: 'Somente trechos necessários devem chegar ao modelo. Confira as fontes retornadas, a versão e quais dados são registrados na trilha.',
          artifact: 'Teste esperado · retorno autorizado, com origem',
        },
      ],
    },
    experiment: {
      prompt: 'Uma conta de suporte consulta o mesmo marcador que uma conta de segurança, em um acervo com permissões diferentes. Escolha como testar.',
      options: [
        {
          label: 'Só mudar o filtro da tela',
          result: 'A lista exibida pode mudar, mas a autorização ainda precisa ser demonstrada.',
          reason: 'Teste o retorno do serviço para as duas identidades, inclusive quando selecionam o mesmo recorte.',
          tone: 'warn',
        },
        {
          label: 'Consultar o marcador com cada identidade',
          result: 'O trecho restrito aparece apenas para a identidade autorizada na configuração do exercício.',
          reason: 'A comparação comprova o que cada conta recebe do serviço. Use dados fictícios para validar o controle.',
          tone: 'good',
        },
        {
          label: 'Pesquisar com a conta autorizada após trocar a versão',
          result: 'A consulta pode mostrar uma referência antiga se a base ainda contiver a versão anterior.',
          reason: 'Vigência e permissão são verificações independentes. Registre qual versão deveria aparecer e confirme a atualização do índice.',
          tone: 'info',
        },
      ],
    },
    examples: [
      {
        title: 'Busca em documentação de vários produtos',
        situation: 'Cada equipe mantém documentos privados e procedimentos compartilhados.',
        action: 'Crie dois usuários de teste e verifique buscas com a mesma pergunta e marcadores fictícios em fontes distintas.',
        evidence: 'Cada retorno respeita o acesso da conta e os documentos compartilhados aparecem para as equipes previstas.',
      },
      {
        title: 'Desativação de um procedimento antigo',
        situation: 'Um runbook obsoleto ainda menciona uma etapa de produção que foi aposentada.',
        action: 'Aplique a política de retenção escolhida, publique a versão vigente e repita a consulta em sessão nova.',
        evidence: 'O trecho ativo cita a versão aprovada. O documento antigo fica ausente do recorte operacional.',
      },
    ],
  },
};
