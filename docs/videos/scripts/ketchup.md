# ketchup — O que mudou enquanto você esteve fora

- **Skill:** `ketchup`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~33–37 s (109 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `ketchup · Resumo rápido e decisões pendentes`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /ketchup resume o que mudou desde a última mensagem em linguagem simples e destaca as decisões esperando você.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o dev mandou um PR, saiu por 40 minutos e voltou para um chat enorme com três PRs da mesma stack prontos ou um teste falhando, sem saber o que mudou nem o que precisa decidir primeiro.
- **Regra de ouro da skill (`skills.js`):** recolher tudo o que aconteceu desde a última mensagem do usuário (sem mexer no código), traduzir o que mudou em palavras simples sem hashes ou caminhos longos, e agrupar as decisões pendentes com risco claro e recomendação.
- **Limitação a respeitar (`parcial`):** cita `/visualize` do Cursor e consulta automática de estado de PR/CI do Cursor para montar o resumo; no MiniMax Code, funciona com base no contexto da conversa e do repositório local.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você saiu para o café e voltou com cinquenta mensagens acumuladas no chat.
2. Tem três pull requests esperando merge e um teste vermelho perdido na fila.
3. A skill ketchup atualiza você em trinta segundos, sem mexer no código.
4. Primeiro, recolhe tudo que aconteceu desde a sua última mensagem na conversa.
5. Depois traduz para linguagem humana, escondendo hashes gigantes e caminhos longos.
6. No fim, agrupa as decisões esperando sua resposta, já com risco e recomendação.
7. Lembre que no MiniMax Code não existe o visualize nem o painel de PR do Cursor.
8. Mesmo assim, o resumo local da sessão continua limpo e direto.
9. Voltou do café? Leia e decida na hora.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Dev voxel volta segurando xícara de café enquanto torre gigante de `50 MSGS` cai sobre o monitor | `50 MENSAGENS!` | Xícara + cascata de notificação |
| 5–10s | Problema | 2 | Três cards de PR giram sem ordem e 1 alerta vermelho pisca perdido no meio | `O QUE EU DECIDO?` | Alerta confuso |
| 10–31s | Virada `/ketchup` | 3–8 | Placa `/ketchup` comprime as 50 mensagens em 1 cartão enxuto: resumo simples no topo e bloco `DECISÃO: ORDEM DOS 3 PRS` com recomendação verde embaixo; selo lateral discreto cita limite `/visualize` e estado PR/CI do Cursor | `1. SÓ O QUE MUDOU` · `2. SEM HASHES` · `3. SUA DECISÃO` | Sopro compressor + carimbo |
| 31–38s | Payoff | 9 | Dev dá um clique confirmando a ordem recomendada e os 3 PRs alinham em fila verde | `DECISÃO EM 30S` | Clique firme + acorde |

## Look-Check obrigatório antes do render total
- [ ] Torre inicial `50 MSGS` dimensionada para não tampar o título `50 MENSAGENS!` no topo de `1080×1920`.
- [ ] Cartão resumido do `/ketchup` com texto curto por linha e margens laterais livres.
- [ ] Selo discreto da limitação do Cursor posicionado no rodapé sem colidir com o bloco `SUA DECISÃO`.
