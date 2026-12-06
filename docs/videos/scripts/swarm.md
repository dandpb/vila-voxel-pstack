# swarm — O mutirão das 12 rotas sem bagunça

- **Skill:** `swarm`
- **Bairro:** Ponte do Paralelismo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado` (`42.37 s` · `4.20 MB` · `-14.6 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [swarm.mp4](../../../public/videos/swarm.mp4) · [swarm-poster.jpg](../../../public/videos/swarm-poster.jpg)
- **Duração medida:** `42.36 s` de narração / `42.37 s` no MP4 (112 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`, fallback `suôrme` / `MiniMáx Côude` em `gen_tts.py`)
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
| 0–4,4s | Gancho | 1 | Monitor na praça exibe pilha de `12 ROTAS DA API` com alerta `AUDITAR AUTH!` e prazo `ANTES DO DEPLOY!` | `12 ROTAS DA API` · `AUDITAR AUTH!` · `ANTES DO DEPLOY!` | Pluck inocente |
| 4,4–13,2s | Problema | 2–3 | À esquerda, `1 EM FILA` (`MUITO LENTO...` → `PERDE O FOCO! ✖`); à direita, `RODANDO SOLTO` estoura em `CAOS DE TEXTO! ✖` no frame 310 | `1 AGENTE EM FILA` → `SOLTO VIRA CAOS!` · `CAOS DE TEXTO! ✖` | Whoosh + batida grave + buzzer |
| 13,2–32,0s | Virada `/swarm` | 4–7 | Na Ponte (`/swarm · PARALELISMO`), exibe regra `PASS / ISSUES / BLOCKED`, divide `4 FATIAS FECHADAS` com dev digitando (`type`), e registra limite `parcial` no MiniMax Code (`✖ Sem environment: cloud`, `✖ Sem model slug nomeado`, `✓ MESMA DIVISÃO LOCAL!`) | `SKILL SWARM` · `1. REGRA DE PRONTO` · `2. 4 FATIAS FECHADAS` · `3. MODO LOCAL (MCODE)` · `PARCIAL / SÓ LOCAL` | Whoosh + stamp + key clicks + stamp |
| 32,0–42,4s | Payoff | 8–9 | No frame 960, luz clara + tabela única `1 RELATÓRIO ÚNICO ✓` + pedestal `12 / 12 / TABELA ✓` viram em uníssono; no frame 1104 cai selo `PRONTO ✓` com os dois devs em Z escalonado | `1 RELATÓRIO ÚNICO ✓` · `12 ROTAS · 1 TABELA` · `12 / 12 / TABELA ✓` · `PRONTO ✓` | Stamp + chime cristalino |

## Look-Check obrigatório antes do render total
- [x] Colunas `1 EM FILA` / `RODANDO SOLTO` e os devs escalonados em `Z` (`0.72` / `1.02`) cabem nas margens laterais de `1080×1920` sem cortes nem oclusão de texto.
- [x] Efeitos `fxBurst` mantidos acima do painel (`y = FLOOR + 3.35..3.45`) sem cruzar nenhum card ou monitor lateral em `qa_sheet.jpg`.
- [x] Tabela final consolidada usa colunas curtas (`ROTA | STATUS`) e pedestal `32px+` legíveis em `720×1280` e no totem 3D.
