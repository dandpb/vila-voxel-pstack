# bro — Fala português claro, sem jargão

- **Skill:** `bro`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–38 s (118 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `bro · Traduz jargão para língua humana`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /bro reescreve apenas a última mensagem do agente em palavras simples do dia a dia, sem inventar informação nova.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** a última mensagem do agente veio cheia de jargão técnico como `refactored the retry middleware to be idempotent on partial writes` ou um erro criptográfico de tipos do TypeScript, e quem lê só quer saber o que mudou de verdade e o que precisa fazer.
- **Regra de ouro da skill (`skills.js`):** pegar somente a última mensagem da conversa (sem puxar histórico anterior nem mexer em código), trocar jargão por palavras simples e manter exatamente o mesmo sentido sem acrescentar dados novos.

## Texto falado (`script.txt` — 1 frase por linha)
1. O agente soltou uma resposta bonita, mas parece escrita em código cifrado: middleware idempotente em escritas parciais.
2. Você só queria saber o que mudou no pull request ou qual campo quebrou no build, sem fazer pós em jargão.
3. A skill bro resolve isso na hora com um comando curto.
4. Ela pega apenas a última mensagem da conversa, sem vasculhar o histórico antigo nem editar nenhum arquivo.
5. Primeiro, limpa os termos técnicos pesados e símbolos de tipo que ninguém entende de primeira.
6. Depois, reescreve tudo em português direto, contando quem faz o quê no dia a dia.
7. O sentido continua idêntico, sem inventar detalhe nem esconder o que precisa de ação.
8. Mensagem complicada virou frase clara em dois segundos.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Balão de fala gigante cheio de engrenagens e palavras `MIDDLEWARE IDEMPOTENTE` cai sobre a cabeça de um dev voxel | `QUE LÍNGUA É ESSA?` | Impacto cômico |
| 5–10s | Problema | 2 | Dev aperta os olhos tentando ler bloco denso de erro de tipos `X não atribuível a Y` | `SÓ QUERIA ENTENDER` | Ruído de estática |
| 10–29s | Virada `/bro` | 3–7 | Placa `/bro` passa como um filtro luminoso na frente do último balão; termos pesados se dissolvem em nuvem e sai uma frase curta limpa: `SE FALHAR NO MEIO, NÃO COBRA 2X` + `VALOR NÃO CABE NO CAMPO`; cadeado indica `SÓ ÚLTIMA MSG` | `1. SÓ ÚLTIMA MSG` · `2. TIRA JARGÃO` · `3. MESMO SENTIDO` | Varredura limpa + pop leve |
| 29–35s | Payoff | 8 | Dev dá joinha aliviado ao lado do cartão traduzido brilhando em verde | `PORTUGUÊS CLARO` | Ding simpático |

## Look-Check obrigatório antes do render total
- [ ] Balão de jargão inicial e cartão traduzido centralizados com folga lateral de pelo menos 10% em `1080×1920`.
- [ ] Filtro `/bro` desliza verticalmente sem esconder o texto antes da transição ficar legível.
- [ ] Frase traduzida final cabe em no máximo 2 linhas legíveis no totem da sala `bro`.
