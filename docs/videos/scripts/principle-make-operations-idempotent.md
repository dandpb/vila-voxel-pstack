# principle-make-operations-idempotent — Caiu no meio? Roda de novo sem medo

- **Skill:** `principle-make-operations-idempotent`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~36–40 s (120 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-make-operations-idempotent · Roda 2x, mesmo efeito`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-make-operations-idempotent garante que jobs e envios retomem do estado exato após quedas sem duplicar trabalho.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um worker morre com status `processando` no meio do lote, ou a rede cai durante o envio de cobrança por e-mail; reexecutar o script duplica cobranças ou trava itens eternamente.
- **Regra de ouro da skill (`skills.js`):** fazer cada operação convergir ao mesmo estado final mesmo após quedas e retries (checar estado/ID antes de agir, expirar `processando` antigo por timeout, gravar em arquivo temporário e renomear no fim).

## Texto falado (`script.txt` — 1 frase por linha)
1. A rede piscou no meio do script de cobrança e ninguém sabe se o e-mail já foi!
2. O dev aperta rodar de novo e o cliente recebe três faturas idênticas na caixa.
3. Operação sem controle de estado transforma cada retry em desastre duplicado.
4. O princípio make operations idempotent faz o sistema convergir sempre ao mesmo lugar.
5. Primeiro, leia o estado atual antes de agir e registre um identificador único.
6. Se o processo cair e travar como pendente, recupere itens vencidos pelo tempo limite.
7. Grave saídas em arquivo temporário e só renomeie quando tudo terminar.
8. Agora você pode rodar o job uma, duas ou dez vezes sem medo.
9. Caiu no meio? Retoma exato de onde parou e entrega o mesmo resultado!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Carta `COBRANÇA` voando em direção a uma caixa de correio quando um raio corta o cabo de rede no meio | `CAIU NO MEIO!` | Raio + corte elétrico |
| 4–13s | Problema | 2–3 | Dev aperta `RODAR DE NOVO` 2 vezes: saem 3 cartas idênticas voando na cara do cliente voxel desesperado | `3 FATURAS IGUAIS` | Carimbo triplo + alarme |
| 13–30s | Virada `/principle-make-operations-idempotent` | 4–8 | Placa `/principle-make-operations-idempotent` abre painel de estado: `ID #98` marcado antes do envio, relógio recupera item `PENDENTE` vencido, e arquivo `.tmp` vira `.json` só no último clique | `1. REGISTRA ID` · `2. EXPIRA TRAVA` · `3. GRAVA ATÔMICO` | Relógio + bip confirmação + troca limpa |
| 30–36s | Payoff | 9 | Dev aperta `RETRY` três vezes seguidas; o painel checa `ID #98 = JÁ ENVIADO` e apenas 1 carta limpinha aparece na caixa do cliente | `10x RETRY = 1 RESULTADO` | Encaixe magnético verde |

## Look-Check obrigatório antes do render total
- [ ] As 3 cartas duplicadas no Ato 2 não devem bloquear a face do cliente nem o texto `3 FATURAS IGUAIS`.
- [ ] Painel de estado (`ID #98`, relógio, `.tmp → .json`) empilhado verticalmente com margem lateral folgada em `1080×1920`.
- [ ] Símbolo `RETRY 3x → 1x` grande e nítido no final para leitura imediata no totem da sala.
