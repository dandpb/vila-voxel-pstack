# swarm — O mutirão das 12 rotas sem bagunça

- **Skill:** `swarm`
- **Bairro:** Ponte do Paralelismo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (112 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `swarm · Trabalhadores paralelos com relatório único`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /swarm define o critério de pronto, divide 12 rotas da API em fatias paralelas e consolida tudo numa única tabela.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o time precisa auditar autenticação ausente em 12 endpoints da API antes do deploy; um agente único se perde no volume e vários pedidos soltos devolvem texto impossível de consolidar.
- **Regra de ouro da skill (`skills.js`):** definir antes o critério de `done` (ex.: `PASS`, `ISSUES` ou `BLOCKED`), repartir o lote em fatias com briefs fechados para N trabalhadores paralelos e consolidar tudo num relatório único sem colar dumps brutos.
- **Limitação a respeitar (`parcial`):** no MiniMax Code não existem `environment: cloud`, `model slug nomeado`, `subagent_type generalPurpose` nem `~/.cursor/rules/pstack-models.mdc`; o vídeo ensina o fatiamento e a tabela consolidada sem prometer workers na nuvem ou seleção de modelo por papel.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você precisa auditar doze rotas da API antes do deploy de hoje!
2. Se um agente só abrir tudo em fila, ele perde o foco na metade.
3. E se rodar tudo solto, volta uma montanha de texto impossível de ler.
4. A skill swarm organiza o mutirão antes de alguém começar.
5. Primeiro, define a regra: cada rota volta aprovada, com falha ou bloqueada.
6. Depois, reparte o lote em quatro fatias, cada uma com missão fechada.
7. No MiniMax Code não há nuvem do Cursor, mas a divisão continua igual.
8. No fim, ela junta tudo numa tabela única, sem colar logs gigantes.
9. Mutirão organizado: cada fatia entrega sua parte e você lê tudo num lugar só!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Pilha vertical de 12 cartões `API /route` gira acima de um relógio de deploy pulsando | `12 ROTAS SEM AUTH?` | Alarme curto |
| 4–12s | Problema | 2–3 | À esquerda, 1 robô tenta carregar os 12 cartões e tropeça; à direita, 4 robôs jogam folhas de log soltas que cobrem a mesa | `1 LENTO` · `SOLTO VIRA CAOS` | Papel voando + erro |
| 12–30s | Virada `/swarm` | 4–7 | Placa `/swarm` fixa carimbo `PASS / ISSUES / BLOCKED`; 4 robôs em profundidade recebem 3 cartões cada em caixas coloridas locais (sem ícone de nuvem) e entregam fichas limpas | `1. CRITÉRIO` · `2. 4 FATIAS` · `3. SÓ LOCAL` | Carimbo + cliques rápidos |
| 30–37s | Payoff | 8–9 | As 4 fichas se encaixam numa única tabela luminosa central com 12 linhas curtas e status verde/amarelo | `1 RELATÓRIO ÚNICO` | Acorde limpo de sucesso |

## Look-Check obrigatório antes do render total
- [ ] Os 12 cartões de rota e os 4 robôs escalonados em profundidade (`Z`) cabem dentro das margens laterais de `1080×1920` sem cortar braços ou texto.
- [ ] Nenhum papel de log voador do Ato 2 cruza na frente do card de texto superior (`SOLTO VIRA CAOS`).
- [ ] A tabela final consolidada usa colunas curtas (`ROTA | STATUS`) legíveis tanto em `720×1280` quanto no totem da sala `swarm`.
