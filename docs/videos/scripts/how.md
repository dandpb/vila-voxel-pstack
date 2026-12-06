# how — O mapa do login por link mágico

- **Skill:** `how`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~36–40 s (117 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `how · Modelo mental do subsistema`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /how mapeia rota, serviço, banco e sessão para explicar como um subsistema funciona e onde cada código deve morar.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um dev entra no projeto e precisa entender como o login por magic link vai do clique até o cookie de sessão, ou descobrir qual módulo já é dono de uma responsabilidade antes de criar um terceiro lugar.
- **Regra de ouro da skill (`skills.js`):** enviar explorador para mapear os pontos reais do fluxo, explicar em ordem de execução onde cada estado nasce e responder qual pacote deve ser dono de código novo com justificativa.
- **Limitação a respeitar (`parcial`):** dispara um subagente com `subagent_type generalPurpose` e `readonly: true`, que no MiniMax Code viram `explore` (modo explorador normal sem o lock de `readonly` e `generalPurpose` do Cursor).

## Texto falado (`script.txt` — 1 frase por linha)
1. Entrou num projeto novo e precisa entender o login por link mágico?
2. Abrir pasta por pasta no chute cansa e não mostra o caminho real.
3. Mexer sem saber quem manda no assunto acaba criando código no lugar errado.
4. A skill how mapeia o funcionamento antes de você editar qualquer linha.
5. Primeiro, ela rastreia o trajeto inteiro: rota, serviço, banco e cookie de sessão.
6. Depois, explica a ordem de execução e onde cada dado é guardado.
7. Se precisar criar algo novo, também indica qual módulo deve ser o dono.
8. No MiniMax Code o explorador roda sem trava de leitura do Cursor, mas o mapa vem completo.
9. Você ganha o desenho mental do sistema e já sabe onde mexer!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Envelope brilhante `MAGIC LINK` flutua sobre uma caixa escura com ponto de interrogação | `COMO ISSO RODA?` | Whoosh curioso |
| 4–12s | Problema | 2–3 | Personagem abre 6 pastas flutuantes perdidas e tenta enfiar um módulo novo numa caixa solta `helpers_3` que balança | `CAÇA-ARQUIVOS` · `LUGAR ERRADO` | Gavetas batendo + alerta |
| 12–31s | Virada `/how` | 4–8 | Placa `/how` acende uma lanterna `EXPLORE` que ilumina 4 estações verticais ligadas por cabo luminoso: `ROTA` → `SERVIÇO` → `BANCO` → `COOKIE`; seta aponta para a estação dona | `1. TRAJETO` · `2. ORDEM E ESTADO` · `3. DONO CERTO` | Pulsos em cascata |
| 31–38s | Payoff | 9 | Caixa escura vira maquete transparente limpa; personagem encaixa a peça nova exatamente no módulo certo com clique verde | `MODELO MENTAL PRONTO` | Encaixe limpo |

## Look-Check obrigatório antes do render total
- [ ] As 4 estações verticais (`ROTA`, `SERVIÇO`, `BANCO`, `COOKIE`) cabem com folga entre o título superior e o rodapé em `1080×1920`.
- [ ] O personagem em destaque no Ato 2 e Ato 4 não tampa as setas do diagrama nem o texto `DONO CERTO`.
- [ ] Rótulos das estações em caixa alta e fonte grossa para leitura clara no totem da sala `how`.
