# in-your-own-words — Confirma o alvo antes de disparar

- **Skill:** `in-your-own-words`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~32–36 s (107 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `in-your-own-words · Alinha o objetivo antes de codar`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /in-your-own-words devolve o objetivo real do usuário nas palavras dele para evitar retrabalho em pedidos ambíguos.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o dev pede "arruma o bug do login", mas existem duas issues de login abertas; ou pede "bota um cache no preço", quando a dor real é só latência de resposta e não necessariamente cache.
- **Regra de ouro da skill (`skills.js`):** reescrever o objetivo usando as palavras do pedido e o contexto da conversa, separar o pedido literal da meta real por trás dele, apontar qual usuário/linha quebra e só pedir confirmação quando houver ambiguidade de verdade.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você pede para arrumar o bug do login, mas há duas falhas diferentes abertas no projeto.
2. Se o agente sair codando no chute, pode resolver o problema errado e perder tempo.
3. A skill in your own words faz o agente repetir o objetivo antes de codar.
4. Ela usa as suas próprias palavras e o contexto do chat para confirmar o que entendeu.
5. Também separa o pedido literal, como colocar cache, da meta real, que é resposta rápida.
6. Aí aponta quem é afetado e exatamente onde quebra.
7. Só pergunta de volta se realmente sobrar dúvida entre dois caminhos.
8. Confirmou o alvo rápido? Agora sim vale codar sem retrabalho.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Balão `ARRUMA O LOGIN` aponta para duas portas vermelhas piscando (`ISSUE #12` e `ISSUE #19`) | `QUAL DOS DOIS?` | Pop duplo |
| 5–10s | Problema | 2 | Agente voxel sai correndo de olhos vendados pela porta errada e bate na parede | `CODANDO NO ESCURO` | Passos + baque |
| 10–30s | Virada `/in-your-own-words` | 3–7 | Placa `/in-your-own-words` acende espelho limpo devolvendo a meta real (`META: RESPOSTA RÁPIDA` / `USUÁRIO: MOBILE` / `ISSUE #12 OU #19?`); dev aponta para a porta certa com um clique | `1. SUAS PALAVRAS` · `2. META REAL` · `3. TIRA DÚVIDA` | Brilho suave + clique |
| 30–36s | Payoff | 8 | Porta correta abre em verde com seta reta até o alvo, sem desperdício | `ALVO CONFIRMADO` | Acorde positivo |

## Look-Check obrigatório antes do render total
- [ ] As duas portas (`ISSUE #12` e `ISSUE #19`) escalonadas em profundidade (`Z`) ou dispostas com margem segura sem cortar na borda de `1080×1920`.
- [ ] Espelho de confirmação mostra no máximo 3 linhas curtas e com alto contraste sobre o fundo.
- [ ] Nenhum prop de porta sobrepõe o título `ALVO CONFIRMADO` no encerramento.
