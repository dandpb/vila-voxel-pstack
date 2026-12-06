# why — Por que o checkout tenta 3 vezes?

- **Skill:** `why`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (113 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `why · História real em commits e PRs`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /why rastreia commits e PRs para explicar por que uma regra existe e separar fato registrado de inferência.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o checkout tem 3 tentativas de cartão (ou um cache de 60 segundos) e ninguém sabe se é bug antigo ou regra intencional de negócio; apagar no escuro traz risco real.
- **Regra de ouro da skill (`skills.js`):** investigar commits e discussões de PRs que criaram ou mudaram a regra, citar o que o autor registrou na época, separar explicitamente fato de inferência e apontar o que o histórico não responde.

## Texto falado (`script.txt` — 1 frase por linha)
1. Por que esse checkout tenta o cartão três vezes? Será que é bug?
2. Ler só o código atual mostra como ele roda, nunca por que nasceu.
3. Apagar uma regra estranha no escuro pode derrubar uma decisão importante de negócio.
4. A skill why investiga o histórico do git antes de você mudar qualquer linha.
5. Primeiro, encontra o commit original e as discussões ligadas àquele pull request.
6. Depois, cita o que o autor registrou na época, sem inventar motivo.
7. Se o registro for curto, ela separa fato comprovado de simples palpite.
8. Assim você descobre que o retry protege o cliente, não é defeito esquecido.
9. Antes de apagar um código estranho, descubra por que ele existe!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Bloco laranja `RETRY x3` pulsa sobre uma linha de checkout com um ponto de interrogação gigante | `BUG OU REGRA?` | Pop inquisitivo |
| 4–12s | Problema | 2–3 | Lupa passa no código atual e só mostra engrenagens sem história; mão com tesoura aproxima do `RETRY x3` e um alarme vermelho pisca | `CÓDIGO NÃO CONTA` | Tic-tac + alerta |
| 12–30s | Virada `/why` | 4–7 | Placa `/why` abre linha do tempo em profundidade com nós de `COMMIT` e cartão `PR #142`; destaca citação verde (`FATO NO PR`) separada de etiqueta amarela (`INFERÊNCIA`) | `1. COMMIT + PR` · `2. CITA AUTOR` · `3. FATO VS PALPITE` | Páginas virando + carimbo |
| 30–37s | Payoff | 8–9 | Tesoura some; bloco `RETRY x3` recebe selo azul `PROTEGE O CLIENTE` e fica firme no checkout | `HISTÓRIA ANTES DO CORTE` | Sino suave de confirmação |

## Look-Check obrigatório antes do render total
- [ ] Os nós da linha do tempo (`COMMIT` e `PR #142`) alinhados ao centro em `1080×1920` sem cortar badges laterais.
- [ ] Separação visual clara entre `FATO NO PR` e `INFERÊNCIA` sem sobreposição da lupa ou da tesoura.
- [ ] Texto do gancho `BUG OU REGRA?` sem colisão com o bloco `RETRY x3` em nenhum frame.
