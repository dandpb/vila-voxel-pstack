# teach — O módulo gigante em conversa clara

- **Skill:** `teach`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (114 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `teach · Diagrama simples e sem palestra`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /teach combina como e por que funciona para ensinar um subsistema em etapas visuais e conversa sob demanda.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** alguém novo no time precisa entender o retry de pagamento (ou revisar um PR de 800 linhas) antes de mexer no código, mas docs longos viram palestra com jargão e leitura linha a linha demora demais.
- **Regra de ouro da skill (`skills.js`):** combinar `how` e `why` numa explicação única, começar pela definição simples e pelo problema resolvido, desenhar o fluxo passo a passo em diagrama claro e entregar a menor resposta completa primeiro, deixando o aprofundamento sob demanda.

## Texto falado (`script.txt` — 1 frase por linha)
1. Precisa entender um módulo de pagamento gigante e ninguém tem tempo para palestra!
2. Textão cheio de jargão cansa rápido e esconde o que realmente importa.
3. Ler linha por linha também demora muito até você enxergar a ideia central.
4. A skill teach transforma a explicação do código numa conversa simples e visual.
5. Primeiro, ela junta o como funciona com o porquê da decisão histórica.
6. Depois, começa direto pelo problema que aquele módulo resolve na prática.
7. Aí desenha o fluxo em etapas: pedido entra, falha, tenta de novo e responde.
8. Ela entrega o essencial primeiro e pergunta onde você quer descer mais fundo.
9. Em poucos passos, você domina o fluxo inteiro sem se afogar em código!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Bloco enorme `PAGAMENTO (800L)` cai na mesa e o dev pisca com cara de sono | `800 LINHAS? SOCORRO` | Bocejo curto + baque |
| 4–12s | Problema | 2–3 | Rolo gigante de pergaminho cheio de jargão desenrola até o chão enquanto um cursor tenta ler linha por linha sem sair do lugar | `TEXTÃO CANSA` | Papel desenrolando |
| 12–31s | Virada `/teach` | 4–8 | Placa `/teach` funde dois feixes (`HOW` + `WHY`) num quadro limpo; aparecem 4 blocos em degraus (`ENTRA` → `FALHA` → `REPETE` → `RESPONDE`) e um cartão de escolha `QUER DETALHAR?` | `1. HOW + WHY` · `2. FLUXO EM ETAPAS` · `3. SOB DEMANDA` | Chime duplo + snap dos blocos |
| 31–38s | Payoff | 9 | Dev sorri apontando para o diagrama compacto de 4 etapas enquanto o bloco gigante fica organizado embaixo | `ENTENDEU DE PRIMEIRA` | Acorde alegre |

## Look-Check obrigatório antes do render total
- [ ] O pergaminho de textão do Ato 2 não cobre o texto superior `TEXTÃO CANSA` ao desenrolar.
- [ ] Os 4 degraus do fluxo (`ENTRA`, `FALHA`, `REPETE`, `RESPONDE`) distribuídos verticalmente com margem lateral segura em `1080×1920`.
- [ ] Dev e quadro do diagrama escalonados em profundidade para não cortar nem o personagem nem o cartão `QUER DETALHAR?`.
