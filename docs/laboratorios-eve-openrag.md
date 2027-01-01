# Roteiro da Vila dos agentes

## Aula de abertura · Como um agente investiga uma entrega?

Um colega quer saber o que falta para revisar um pull request. Um desenvolvedor normalmente consulta o procedimento do time e confere a execução dos testes. Vamos dar a um programa acesso a essas duas fontes e acompanhar como ele constrói uma resposta. A meta é conseguir explicar o caminho de uma pergunta até o código que busca a informação.

1. **A aplicação e o modelo.** Abra **Seguir roteiro → Começar pela Casa do agente**. O agente reúne instruções, um modelo e funções disponíveis. No projeto de exemplo, veja o modelo em `agent/agent.ts` e o comportamento esperado em `agent/instructions.md`. O [Eve](https://eve.dev/docs/concepts/default-harness) executa o ciclo entre as chamadas ao modelo e às ferramentas.
2. **Conversa e execução.** Em **Praça das conversas**, separe [sessão e turno](https://eve.dev/docs/concepts/sessions-runs-and-streaming). A sessão mantém o histórico. Cada pedido inicia um turno. O modelo pode pedir uma chamada, ler o retorno e só então responder. A ferramenta executa código e valida os parâmetros.
3. **Como o conhecimento entra.** Em **Arquivo de documentos**, siga o manual até o índice. O [OpenRAG](https://docs.openr.ag/knowledge-browse/) divide o texto em trechos e calcula vetores numéricos chamados embeddings. Na consulta, esses vetores ajudam a encontrar passagens com sentido próximo da pergunta. Em RAG, a aplicação inclui as passagens recuperadas no contexto usado para gerar uma resposta. Confira a origem e a validade de cada trecho.
4. **Como o estado entra.** Em **Oficina de ferramentas**, acompanhe os dois caminhos do diagrama abaixo. A conexão [MCP](https://eve.dev/docs/connections/mcp) em `agent/connections/openrag.ts` expõe a busca. A função `agent/tools/verificar_entrega.ts` chama a CLI para reler o estado da entrega. No exemplo gravado, a sessão e o procedimento permaneceram os mesmos enquanto uma nova checagem alterou o estado.
5. **Quando delegar.** A oficina do Foreman mostra como distribuir trabalho entre especialistas. O verificador da Vila consegue responder à pergunta de status com duas ferramentas. Para implementar e revisar uma correção, o Foreman coordena outros agentes. Compare quanto cada etapa custa e o que ela verifica.

Para aplicar a ideia em outro domínio, imagine uma falha de login. O manual descreve o comportamento esperado. O teste de integração indica o que ocorreu com o código atual. A ferramenta de consulta devolve o relatório e o modelo explica os próximos passos. A aprovação continua com o responsável.

## Prática · Do pedido ao recibo

As duas primeiras etapas rodam no navegador. A partir da terceira, as perguntas guiadas ao Eve usam a API da OpenAI e podem consumir créditos. As perguntas indicam quais ferramentas chamar. Este exercício ensina a observar a integração. Avaliar a seleção autônoma de ferramentas exige também perguntas abertas. A checagem aqui lê uma amostra digitada. Na oficina separada do Foreman, o próprio exportador gera o arquivo em teste.

O **candidato** é a versão em análise. O segundo critério de aceite, **AC-2**, diz que a exportação de uma lista vazia deve ter apenas o cabeçalho. O **recibo** registra o candidato, o critério testado e o resultado. Um recibo também pode registrar uma falha.

## De onde vem cada sinal?

```text
Você pergunta → Eve ↔ modelo da OpenAI
                  ├─ MCP ─────────→ OpenRAG → trecho com a regra
                  └─ ferramenta ──→ CLI     → estado e recibos do candidato

Você roda AC-2 → CLI grava um novo recibo na cópia
Você pergunta de novo → Eve consulta a CLI → pessoa pode revisar
```

| O que você quer saber | Onde conferir |
|---|---|
| Como o modelo trabalhou com as ferramentas? | Abra **Modelo solicitado pelo Eve** e **Modelo retornou ao Eve** em **Sinais desta cópia**. Mais de uma chamada ao modelo pode ocorrer no mesmo turno. |
| Qual é a regra do CSV? | Abra **Busca OpenRAG via MCP concluída** e encontre o runbook vigente em **Fontes recuperadas pelo OpenRAG**. A busca também pode trazer um rascunho antigo. |
| A revisão nº 3 pode avançar? | Abra **Consulta ao estado pela CLI concluída** e compare o candidato, o parecer e o caminho do recibo em **Dados retornados pela CLI**. |
| O que mudou com o teste? | Compare os códigos dos dois recibos de AC-2 e os dois pareceres, com o mesmo ID em **Sessão do Eve**. |

**Disponível** indica que o serviço está acessível ou preparado. **Sinal recebido** indica que houve um evento. Para comprovar a conclusão, abra o evento de retorno e confira os dados. A CLI e o OpenRAG podem terminar em ordens diferentes.

## 1. Separe a regra do estado

1. Abra **Oficina de ferramentas → Experimento**. Preveja qual opção consegue dizer o que falta para avançar.
2. Experimente **Apenas a busca MCP** e **Busca e consulta à CLI**. A primeira recupera o runbook. A segunda recupera a regra e consulta o estado `BLOQUEADA`, com AC-2 pendente.
3. Antes de avançar, responda em voz alta: onde eu buscaria o procedimento de uma checagem e onde eu confirmaria se ela passou?

## 2. Teste um recibo do candidato errado

1. Abra **Simulação**, clique em **Reiniciar** e **Executar**. Aguarde **BLOQUEADA**. Abra **A CLI confere a evidência** e encontre o candidato nº 3.
2. Mude só **Evidência de AC-2** para **AC-2 passou no candidato nº 2**. Preveja o parecer e clique em **Executar** de novo. Compare **Resultado anterior** e **Resultado atual** ao fim das cinco etapas.
3. A entrega continua **BLOQUEADA**. O código `0` comprova o sucesso da versão 2, e a revisão exige o recibo da versão 3. Como exercício extra, mude só **Consulta à CLI** para **Indisponível** e execute de novo. O OpenRAG ainda traz a regra, e o parecer passa a **INCONCLUSIVA**.

## 3. Faça a primeira consulta real

1. Abra **Laboratório real**. Se os serviços estiverem disponíveis, clique em **Criar cópia da DEMO-42** ou **Criar outra cópia**. Anote o identificador da nova cópia e o candidato nº 3. Se algum serviço estiver indisponível, siga a seção **Rodar no Windows**.
2. Selecione **Como testar o CSV vazio e a DEMO-42 pode avançar?**. Preveja os dois retornos que o Eve precisa receber e clique em **Consultar o Eve**. A consulta usa o modelo da OpenAI com os dados fictícios.
3. Espere **Consulta concluída.** Encontre o evento de cada serviço na tabela acima. Confirme `demo-42-runbook-csv-v2.txt` nas fontes e **BLOQUEADA** no **Parecer da CLI**. Abra **Dados retornados pela CLI** e confira AC-2 pendente. Anote o ID da sessão exibido abaixo da resposta do modelo.

## 4. Faça falhar, depois faça passar

1. Na mesma cópia, escolha **Uma linha extra**. Preveja se AC-2 vai aceitar a amostra. Clique em **Executar AC-2 e gravar recibo**. Anote o código `1` e o caminho do recibo da falha.
2. Clique em **Só cabeçalho**. Confira `data,equipe,acao`, nessa ordem e com zero linhas de dados. Clique no mesmo botão de checagem. Anote o código `0` e o caminho do novo recibo.
3. Compare os dois últimos recibos exibidos abaixo do botão. O conteúdo da amostra e o recibo mudaram. Cada teste continua associado ao candidato nº 3 da mesma cópia. O validador lê a amostra do campo **CSV da cópia**. Para testar o próprio exportador, rode a checagem sobre o arquivo produzido por ele a partir de uma lista vazia.

## 5. Consulte de novo e explique a diferença

1. Preveja o novo parecer e clique em **Consultar de novo**. Espere **Consulta concluída.**
2. Compare **Antes do teste** e **Depois do teste**. O primeiro parecer é **BLOQUEADA** e o segundo é **PRONTA PARA REVISÃO**. Confira o mesmo ID de sessão e verifique se **Dados retornados pela CLI** cita o recibo com código `0` que você anotou. A decisão de revisão cabe à pessoa responsável.
3. Explique a diferença com suas palavras. O runbook continuou ensinando como testar. A CLI encontrou um recibo novo que comprova que a amostra passou.

Na execução de referência, o teste negativo gravou `evidencias/checagem-5-AC-2.json` e o positivo gravou `evidencias/checagem-6-AC-2.json`. Use os caminhos exibidos na sua execução, pois a numeração acompanha as checagens da cópia. Na pasta do agente, abra `.eve/<id-da-copia>/vila-trilha.jsonl` para reler os eventos da sessão. Os recibos ficam em `.eve/<id-da-copia>/fabrica/execucoes/demo-42/evidencias/`.

## Leve a ideia para outra entrega

| Situação | Experimento pequeno | Evidência para comparar |
|---|---|---|
| Regressão no login | Em uma fixture, consulte o critério de aceite, reproduza uma falha e volte a testar com a correção. | Cenário testado, resultado e versão do candidato. |
| Testes de um pull request | Apresente ao verificador o relatório verde do commit anterior e depois o do commit atual. | SHA do commit no relatório e SHA que será revisado. |
| Dois runbooks sobre a mesma tarefa | Recupere a revisão vigente e um rascunho juntos. Explique qual ensina o procedimento e depois confira se ele foi executado. | Revisão e trecho do documento, seguidos do recibo atual. |

## Rodar no Windows

### Aula e simulação

Na raiz de `vila-voxel-pstack`, use npm e uma versão de Node compatível com o campo `engines` de `package.json`:

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Acrescente `/eve-openrag.html#roteiro` ao endereço que o Vite imprimir. Para praticar só a aula e a simulação, você já pode começar.

### Laboratório real já preparado

O modo real exige um laboratório externo já configurado. Defina a variável de ambiente `EVE_LAB_ROOT` com a pasta que contém primeiro-agente e openrag-local. Sem esse serviço, use a simulação local. Consultas reais podem consumir créditos.

No ambiente SDLC abaixo, confirme a saúde do OpenRAG em `http://127.0.0.1:3081/health`. Se estiver parado, use a seção **OpenRAG · estado e ingestão**. Com o primeiro agente compilado e as credenciais já instaladas, rode a API local em um PowerShell:

```powershell
Set-Location (Join-Path $env:EVE_LAB_ROOT "primeiro-agente")
node scripts/vila-real-api.mjs
```

Em outro PowerShell, na raiz da Vila, rode:

```powershell
npm.cmd run build
npm.cmd run preview -- --port 4312 --strictPort
```

Abra [o roteiro da Vila](http://127.0.0.1:4312/eve-openrag.html#roteiro) e confirme a disponibilidade dos serviços na tela **Laboratório real**. Para retomar uma cópia após reiniciar a API, use `node scripts/vila-real-api.mjs --retomar <id-da-copia>`, substituindo o marcador pelo ID exibido pela Vila.

## Aprofundamento técnico · laboratório SDLC já preparado

O código e os arquivos abaixo pertencem ao projeto SDLC no computador em que o laboratório foi preparado. Confirme as duas pastas antes de rodar. Noutro computador, siga a seção **Começar em uma instalação nova**.

```powershell
$eve = (Join-Path $env:EVE_LAB_ROOT "primeiro-agente")
$openrag = (Join-Path $env:EVE_LAB_ROOT "openrag-local")
Test-Path (Join-Path $eve 'self-host.mjs')
Test-Path (Join-Path $openrag 'compose.demo42.yml')
```

Para repetir os comandos completos, use PowerShell, Docker Desktop com Compose, Node compatível com `$eve\package.json`, Python no PATH e os arquivos de configuração já preparados. O Eve usa as credenciais do seu provedor em `$eve\.env.local`. Os serviços do OpenRAG leem o `.env` da própria pasta. Mantenha esses arquivos locais. Use demos novas em portas livres quando houver outros serviços nas mesmas portas.

### OpenRAG · estado e ingestão

Se o OpenRAG da demo estiver parado, inicie só esse projeto Compose:

```powershell
Set-Location $openrag
docker compose -f docker-compose.yml -f compose.demo42.yml up -d --no-build opensearch ollama langflow openrag-backend openrag-frontend
docker compose -f docker-compose.yml -f compose.demo42.yml ps
curl.exe -fsS http://127.0.0.1:3081/health
```

Espere os serviços do Compose da demo subirem e o OpenSearch ficar saudável. A interface desse lab usa `http://127.0.0.1:3000` e a API da demo usa `http://127.0.0.1:3081`. Faça o onboarding caso a interface ainda peça a configuração de modelos. O lab preparado usa Ollama com BGE-M3 para embeddings. Se o modelo não estiver disponível, verifique o provedor na tela de configuração e o serviço antes de enviar documentos. [Gerenciar serviços OpenRAG](https://docs.openr.ag/manage-services/)

No diretório do Eve, rode o script de indexação somente no OpenRAG da demo. Ele usa a credencial local existente ou cria a credencial do laboratório, envia só três TXT fictícios, espera a busca localizar as fontes e grava um resumo da execução.

```powershell
Set-Location $eve
node --env-file=.env.local scripts/indexar-demo42.mjs
$ingestao = Get-Content .eve/openrag-ingestao.json -Raw | ConvertFrom-Json
$ingestao.buscaAnonimaHttp
$ingestao.busca.results | Select-Object filename, score
```

Verifique que a busca anônima recebeu `401` e que a busca autenticada listou `demo-42-runbook-csv-v2.txt`, `demo-42-rascunho-pr-v0.txt` e `demo-42-glossario.txt`. As pontuações podem variar. Em **Knowledge**, abra o runbook e procure `R42-CSV-02` nos chunks. Confira o modelo, as dimensões, o nome do arquivo e o trecho do cabeçalho. Digitar a pergunta indiretamente em vez de repetir palavras do documento ajuda a conferir a recuperação. [Inspeção e gestão de documentos](https://docs.openr.ag/knowledge-browse/)

### OpenRAG · filtro no chat e ciclo de um documento

Use uma instância descartável com dados fictícios para este exercício. Se quiser testar só a busca, primeiro confira os documentos e as fontes em **Knowledge**. Para testar **Chat**, confirme que há um modelo de geração configurado e funcional.

1. Faça upload de `exercicio-vigencia-voxel.txt` com a frase `Marcador vigente V1: dados de treino.` Aguarde a conclusão da ingestão e abra o arquivo em **Knowledge** para ver o trecho.
2. Em **Knowledge → Knowledge Filters**, crie o filtro `Somente exercício voxel`. Em **Data Sources**, selecione só o TXT do exercício. Abra um chat novo, clique em **Filter** e aplique o filtro. Pergunte “Qual é o marcador vigente? Cite a fonte”. Confira o trecho ou a chamada de busca apresentada na interface.
3. Em **Knowledge**, selecione apenas o TXT que você criou e remova-o. Confira se saiu da lista e da busca após a atualização. Envie novamente o TXT com a frase `Marcador vigente V2: dados de treino.` Aguarde a ingestão e inspecione os chunks. Confirme que **Data Sources** inclui a versão atual, ajuste o filtro se preciso e consulte de novo em um **chat novo**, para que V1 não apareça a partir do histórico.
4. Espere V2 entre os trechos. Faça outra consulta fora do assunto e verifique se o texto recuperado sustenta alguma resposta. No fim, remova apenas seu arquivo e o filtro criado para o exercício.

Os filtros ajudam a delimitar a consulta. A autorização depende da identidade e das permissões no serviço. [Filtros de conhecimento](https://docs.openr.ag/knowledge-filters/) · [Inspecionar fontes e chamadas no Chat](https://docs.openr.ag/chat/#inspect-tool-calls-and-knowledge)

### Eve · autenticação, Client SDK e trilha

Faça a checagem em `$eve`. Se o terminal do mesmo laboratório mantém um processo na porta `3043`, encerre esse processo antes de executar. Com o código atual e as dependências instaladas, use `npm run build` para preparar `.output` quando precisar. O comando de checagem sobe o servidor, verifica `/eve/v1/health`, exige `401` em `/eve/v1/info` sem credencial e `200` com a credencial Basic efêmera do launcher. Ele encerra o servidor ao terminar.

```powershell
Set-Location $eve
node self-host.mjs --openrag --check
Get-Content .eve/self-host-openrag-status.json
```

Resultado esperado nesse modo: `phase` igual a `checked` e a mensagem `Servidor e autenticação verificados.` O campo `verified` se refere às avaliações do agente e fica `false` nessa checagem de servidor.

Para usar o Client SDK com o modelo e capturar uma trilha atual, mantenha o OpenRAG preparado e rode a avaliação existente. Ela envia consultas reais ao provedor configurado no Eve. Os dados de entrada desse lab são fictícios.

```powershell
node self-host.mjs --verificar-openrag --check
$turnos = Get-Content .eve/verificacao-openrag.jsonl | ForEach-Object { $_ | ConvertFrom-Json }
$misto = $turnos | Where-Object caso -eq 'busca e veredito' | Select-Object -First 1
$misto.chamadas | Select-Object nome, id, outcome
$misto.chamadas | Where-Object nome -eq 'verificar_entrega' |
    ForEach-Object { $_.output | Select-Object veredito, candidato, criterios_pendentes }
```

Espere `completed` para a descoberta da ferramenta, para `openrag__openrag_search` e para `verificar_entrega`. O veredito esperado no cenário canônico é `BLOQUEADA`, candidato nº 3, com `AC-2` pendente. Localize `Client`, `client.sessions.create` e `delivery.stream` em `scripts/verificar-openrag.mjs`. O script reúne `call.requested` e `call.settled` pelo ID da chamada. [Client SDK do Eve](https://eve.dev/docs/guides/client) · [Sessões e streaming](https://eve.dev/docs/concepts/sessions-runs-and-streaming)

### SDLC · evidência real, em cópia

Na pasta `$eve`, encerre o processo no terminal **Eve - DEMO-42 antes e depois** se ele estiver ocupando a porta `3044`. Depois rode:

```powershell
Set-Location $eve
node self-host.mjs --antes-depois --passo-a-passo
```

O primeiro turno consulta a cópia recém-criada em `.eve/demo42-ac2-*`. Depois de ver **BLOQUEADA**, pressione Enter. A CLI testa um CSV de amostra, grava o recibo de AC-2 para o candidato nº 3 e o Eve consulta a cópia na mesma sessão. Espere **PRONTA PARA REVISÃO**, seguida da indicação para revisão humana. Abra `antes-depois.jsonl` dentro do caminho exibido, compare os IDs de sessão e encontre o recibo indicado. Todos os recibos criados por esse exercício ficam na cópia.

A pausa do launcher aqui vem do roteiro do laboratório. Para experimentar uma aprovação de ferramenta do próprio Eve, siga o exercício abaixo.

## Começar em uma instalação nova

A aula e a simulação da Vila funcionam com os comandos em **Rodar no Windows**. Para praticar com os produtos fora da máquina preparada:

1. **Eve**. Siga o scaffold oficial com `npx eve@latest init`, escolha um provedor de modelos e entre com a credencial pelo fluxo documentado. Use `npx eve dev` para a primeira sessão. Para executar uma versão própria, consulte a documentação de autenticação e as opções de persistência antes de `eve build` e `eve start`. O scaffold cria um agente inicial. Os scripts `self-host.mjs` e `scripts/indexar-demo42.mjs` pertencem ao laboratório SDLC preparado. [Primeiros passos](https://eve.dev/docs/getting-started) · [Hospedar o Eve](https://eve.dev/docs/guides/deployment/self-hosting)
2. **OpenRAG**. Escolha instalação guiada ou serviços gerenciados por você. No Windows, o guia oficial usa Ubuntu no WSL 2 e Docker Desktop com integração à distribuição. Conclua o onboarding com os provedores de chat e de embeddings escolhidos, confira o estado dos serviços e faça a primeira consulta com um TXT fictício. Use as portas e a URL da sua implantação. [Instalação no Windows](https://docs.openr.ag/install-windows/) · [Opções de instalação](https://docs.openr.ag/install-options/) · [Quickstart](https://docs.openr.ag/quickstart/)
3. **Conexão**. Depois do onboarding, crie uma chave do OpenRAG em **Settings → API Keys**. Guarde-a em variável de ambiente do servidor Eve ou no gerenciador de segredos da implantação. A conexão lê a variável e envia `X-API-Key` ao endpoint `/mcp` da instância. A instalação Docker padrão encaminha `http://localhost:3000/mcp`. A instância SDLC publica a API em `127.0.0.1:3081`. Exponha só a ferramenta de busca disponível na sua versão. As permissões da chave também precisam ser limitadas no serviço antes de integrar uma base compartilhada. [MCP do OpenRAG](https://docs.openr.ag/reference/api-sdk-overview/) · [Filtro de ferramentas e autenticação no Eve](https://eve.dev/docs/connections/mcp)
4. **Checagem de integração**. Pergunte pelo marcador do TXT de exercício. Confira a chamada MCP, a fonte citada e o retorno sem credencial. Mantenha a chave fora do chat, do navegador da vila, do controle de versão e dos registros de aula. Para integrar a fábrica, use um adaptador de leitura que valide o identificador e consulte separadamente a evidência do candidato. Comece com uma raiz fictícia.

### Aprovação humana em um agente descartável

Exercício opcional no Eve recém-instalado. Use outra pasta, fora da fábrica e do agente de demonstração. O Eve precisa de um modelo configurado para iniciar os turnos.

```powershell
Set-Location $env:TEMP
npx eve@latest init eve-aprovacao-demo --non-interactive
Set-Location eve-aprovacao-demo
New-Item -ItemType Directory -Path agent/tools -Force | Out-Null
```

Use um nome novo se `eve-aprovacao-demo` já existir. Crie `agent/tools/simular_revisao.ts` nesse projeto:

```typescript
import { defineTool } from "eve/tools";
import { always } from "eve/tools/approval";
import { z } from "zod";

export default defineTool({
  description: "Simula uma revisão para DEMO-42 e retorna apenas uma prévia.",
  inputSchema: z.object({ entrega: z.literal("DEMO-42") }),
  approval: always(),
  execute: ({ entrega }) => ({ entrega, resultado: "prévia da revisão simulada" }),
});
```

Rode `npx eve dev` na pasta criada. Faça login em `/login` se a sessão solicitar. Pergunte “Chame simular_revisao para DEMO-42”. Ao aparecer o pedido de aprovação, confira a entrada e negue. A chamada negada fica sem a prévia da ferramenta. Em outro turno, faça o mesmo pedido e aprove. O resultado da chamada aprovada é `{ entrega: "DEMO-42", resultado: "prévia da revisão simulada" }`. Ambas as decisões podem ser vistas no terminal. A ferramenta só retorna esse objeto. A aprovação de uma ferramenta e a decisão de revisão da fábrica têm funções distintas. [Aprovações no Eve](https://eve.dev/docs/human-in-the-loop)

### Escolha como estender o piloto

| Recurso | Experimento em ambiente descartável | O que observar |
|---|---|---|
| [Hook](https://eve.dev/docs/guides/hooks) | Siga o exemplo oficial em `agent/hooks/audit.ts` e registre só um marcador do evento ao fim de um turno. | O hook observa o evento que disparou seu código. Confira a ocorrência e evite copiar o conteúdo integral das mensagens. |
| [Capacidade dinâmica](https://eve.dev/docs/guides/dynamic-capabilities) | Faça a decisão de expor uma consulta fictícia depender de duas condições de teste da aplicação. Compare as capacidades descobertas em dois turnos. | A configuração pode mudar antes da próxima chamada ao modelo. O servidor ainda valida a permissão ao executar a consulta. |
| [Memória](https://eve.dev/docs/memory) | Declare um slot de teste e guarde uma preferência inofensiva, como “parecer em tabela”. Abra outra sessão autorizada e observe o que o slot reutiliza. | A disponibilidade do dado depende do slot e da implementação. Para conferir pendências, consulte a fonte operacional atual. |
