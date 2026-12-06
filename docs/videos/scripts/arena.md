# arena — A disputa das três soluções no cadastro

- **Skill:** `arena`
- **Bairro:** Ponte do Paralelismo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (113 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `arena · Compete, avalia e enxerta o melhor`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /arena cria critérios claros, compara soluções em pastas separadas e combina as melhores partes numa base vencedora.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o wizard de cadastro travou porque há divergência sobre o formato do finish (salvar tudo no fim vs. salvar por etapa); escolher no chute ou misturar na mão quebra o fluxo.
- **Regra de ouro da skill (`skills.js`):** definir uma rubrica de 3 a 6 critérios antes da disputa, gerar N soluções paralelas isoladas, eleger a base vencedora pela rubrica e enxertar apenas os melhores trechos das perdedoras.
- **Limitação a respeitar (`parcial`):** no MiniMax Code não há `~/.cursor/rules/pstack-models.mdc`, `Task tool com model slug nomeado`, `git worktree` automático nem `subagent_type generalPurpose`; todos os candidatos usam o mesmo modelo em pastas distintas no lugar de worktrees.

## Texto falado (`script.txt` — 1 frase por linha)
1. O cadastro travou e o time não concorda com o melhor caminho!
2. Um dev quer salvar tudo no final, outro prefere salvar passo a passo.
3. Escolher no chute ou misturar tudo na mão costuma quebrar o fluxo inteiro.
4. A skill arena coloca as ideias para competir em paralelo.
5. Primeiro, define de três a seis critérios do que faz uma entrega boa.
6. Depois, cada solução nasce em pasta separada, sem copiar a rival.
7. Mesmo sem worktree nem troca de modelo no MiniMax Code, a disputa funciona igual.
8. A banca avalia, elege a base vencedora e enxerta só o melhor das outras.
9. Em vez de apostar numa tentativa só, você fica com a campeã reforçada!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Tela de `Cadastro` pisca travada no botão `FINALIZAR` com dois balões de opinião apontando para lados opostos | `QUAL É O MELHOR?` | Clique travado |
| 4–12s | Problema | 2–3 | Dois blocos de código colidem no centro tentando se fundir à força e soltam faíscas vermelhas | `MISTURA QUEBRA TUDO` | Batida seca + erro |
| 12–30s | Virada `/arena` | 4–7 | Painel `/arena` abre placa de `RUBRICA (4 CRITÉRIOS)`; 3 pódios em profundidade (`pasta-a`, `pasta-b`, `pasta-c`) constroem protótipos com divisórias entre eles | `1. RUBRICA` · `2. PASTAS ISOLADAS` · `3. MESMO MODELO` | Gongo de arena + pop |
| 30–37s | Payoff | 8–9 | Pódio `B` recebe coroa verde e puxa um bloco dourado de `A` e outro de `C`, formando um módulo sólido e alinhado | `CAMPEÃ REFORÇADA` | Encaixe magnético + fanfarra leve |

## Look-Check obrigatório antes do render total
- [ ] Os 3 pódios (`pasta-a`, `pasta-b`, `pasta-c`) dispostos em diagonal/profundidade (`Z`) sem encostar nas bordas de `1080×1920`.
- [ ] Placa de `RUBRICA` posicionada no terço superior sem sobrepor a cabeça ou os blocos da base vencedora durante o enxerto.
- [ ] Texto curto das etiquetas de pasta e do selo `CAMPEÃ REFORÇADA` legível na miniatura do totem da sala `arena`.
