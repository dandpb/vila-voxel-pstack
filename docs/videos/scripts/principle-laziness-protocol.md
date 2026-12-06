# principle-laziness-protocol — A menor mudança que resolve

- **Skill:** `principle-laziness-protocol`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–40 s (123 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-laziness-protocol · Menos código, zero camada`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-laziness-protocol prefere corrigir uma linha ou centralizar um valor em vez de inventar abstrações novas.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um erro de contagem (`off-by-one`) no laço de retry leva alguém a propor um framework com wrapper de estratégia, arquivos de config e testes extras; ou um timeout de `30s` está repetido em três arquivos.
- **Regra de ouro da skill (`skills.js`):** preferir deletar código e fazer a menor mudança que resolve em vez de criar novas abstrações ou camadas para manter (usada por `poteto-mode` e `figure-it-out`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Um erro de apenas um número apareceu no laço de tentativa do sistema.
2. E qual foi a primeira ideia? Criar uma classe de estratégia, uma fábrica e três arquivos novos!
3. No fim, o bug de uma linha vira um mini sistema inteiro para manter pelo resto da vida.
4. O princípio laziness protocol defende a preguiça inteligente no código.
5. Antes de inventar qualquer camada nova, pergunte qual é a menor mudança que resolve de verdade.
6. No bug de contagem, você corrige exatamente aquela única linha e roda o teste.
7. No tempo limite repetido em três lugares, só puxa para uma constante única e apaga as cópias.
8. Menos código novo significa menos peso para carregar amanhã.
9. A melhor abstração é a que você não criou.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Bloco de laço pisca vermelho com `INDICE + 1` solto no topo | `BUG DE 1 LINHA` | Bip curto |
| 4–14s | Problema | 2–3 | De repente caem 4 caixas enormes ao redor (`STRATEGY`, `FACTORY`, `CONFIG`, `WRAPPER`), esmagando a tela inteira por causa de um bug minúsculo | `VIROU UM FRAMEWORK` | Estrondo pesado |
| 14–29s | Virada `/principle-laziness-protocol` | 4–8 | Placa `/principle-laziness-protocol` encolhe e explode as 4 caixas inúteis, deixando só a linha vermelha virar verde (`-1` corrigido); ao lado, três rótulos `30s` convergem para 1 única plaquinha `TIMEOUT = 30s` | `1. SEM CAMADA NOVA` · `2. CORRIGE 1 LINHA` · `3. 1 CONSTANTE SÓ` | Puf leve + snap |
| 29–36s | Payoff | 9 | Diff mínimo verde com `+1 -1` brilha limpo no centro da tela leve e vazia | `DIFF MÍNIMO, VITÓRIA` | Sino cristalino |

## Look-Check obrigatório antes do render total
- [ ] As 4 caixas gigantes (`STRATEGY`, `FACTORY`, `CONFIG`, `WRAPPER`) cabem empilhadas em `1080×1920` sem cortar o texto da base nem do topo.
- [ ] O diff `+1 -1` no payoff tem tamanho suficiente para leitura instantânea em `720×1280` e no totem da sala.
- [ ] Transição das três placas `30s` para uma constante não sobrepõe a legenda central `1 CONSTANTE SÓ`.
