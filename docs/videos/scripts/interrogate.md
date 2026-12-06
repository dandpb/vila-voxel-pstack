# interrogate — Fogo cruzado contra o cache de token

- **Skill:** `interrogate`
- **Bairro:** Ponte do Paralelismo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~36–40 s (118 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `interrogate · Stress test com prova real`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /interrogate coloca adversários para tentar quebrar uma mudança e só aceita falhas reproduzidas com comando real.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um PR adiciona cache de token e o time quer achar pontos de quebra antes do merge, sem aceitar elogio vazio nem defeito hipotético sem evidência.
- **Regra de ouro da skill (`skills.js`):** fixar a intenção do PR em uma frase no escopo do diff, mandar adversários atacarem com repros reais (teste falhando ou saída de comando) e descartar qualquer achado que não reproduza na reexecução — aceitando "zero achados" quando nada quebra.
- **Limitação a respeitar (`parcial`):** depende de `subagent_type generalPurpose`, `git worktree` e painel de revisores em `~/.cursor/rules`; no MiniMax Code não existem worktrees automáticos nem painel de modelos do Cursor, mas a exigência de reprodução comprovada permanece.

## Texto falado (`script.txt` — 1 frase por linha)
1. Esse cache de token parece ótimo, mas aguenta ataque antes do merge?
2. Revisão comum ou passa pano no código ou inventa defeito teórico sem prova.
3. Aí o bug real vai para produção enquanto o time debate detalhe inútil.
4. A skill interrogate manda adversários tentarem quebrar a sua mudança.
5. Primeiro, resume em uma frase o objetivo do diff e trava o escopo.
6. Depois, cada atacante roda um comando ou teste real tentando derrubar o código.
7. Sem worktree nem painel do Cursor no MiniMax Code, a regra da prova continua firme.
8. Se a falha não se repetir na execução, sai fora, e sem bug real volta zero achados.
9. Menos palpite no escuro, só defeito comprovado antes de aprovar o código!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Cofre luminoso `TOKEN CACHE` gira no centro enquanto setas de alerta rondam ao redor | `AGUENTA ATAQUE?` | Zumbido tenso |
| 4–12s | Problema | 2–3 | Um revisor carimba `LGTM!` de olhos fechados; outro segura balão enorme `ACHO QUE QUEBRA` que explode em fumaça vazia | `LGTM CEGO` · `PALPITE SEM PROVA` | Carimbo fofo + estouro de bolha |
| 12–31s | Virada `/interrogate` | 4–8 | Placa `/interrogate` fixa card `INTENÇÃO DO DIFF` no topo; 2 robôs adversários disparam comandos no terminal contra o cofre: um gera `FAIL` vermelho reproduzido e fica; outro sem `repro` vira poeira e some | `1. TRAVA INTENÇÃO` · `2. RODA REPRO` · `3. ZERO PALPITE` | Teclado rápido + buzzer de repro + poof |
| 31–38s | Payoff | 9 | Relatório final limpo exibe apenas `1 BUG PROVADO` (ou card `0 ACHADOS REAIS` ao lado) com log de comando anexado | `SÓ BUG COMPROVADO` | Clique de trava segura |

## Look-Check obrigatório antes do render total
- [ ] Card `INTENÇÃO DO DIFF` no topo respeita a zona segura vertical de `1080×1920` sem colidir com o cofre `TOKEN CACHE`.
- [ ] Os 2 robôs adversários ficam escalonados em profundidade e dentro das margens laterais ao disparar contra o cofre.
- [ ] Saída do terminal (`FAIL` vs descartado) com contraste alto e fontes grandes para continuar legível no totem da sala `interrogate`.
