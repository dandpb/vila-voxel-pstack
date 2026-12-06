# how — O mapa do login por link mágico

- **Skill:** `how`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.8/10 · 2 rodadas)` (`43.33 s` · `4.26 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [how.mp4](../../../public/videos/how.mp4) · [how-poster.jpg](../../../public/videos/how-poster.jpg)
- **Duração medida:** `43.33 s` (117 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,0s | Gancho | 1 | Monitor na praça exibe `MAGIC LINK` (`COMO ISSO RODA?` · `Clique -> Token -> Cookie` · `PROJETO NOVO!`) | `MAGIC LINK` · `COMO ISSO RODA?` · `PROJETO NOVO!` | Pluck curioso |
| 4,0–13,0s | Problema | 2–3 | No escritório, `PASTA A PASTA` (`SEM O FLUXO...`) e `ONDE COLOCAR?` escalam para alarme vermelho `CÓDIGO NO LUGAR ERRADO!` e `LUGAR ERRADO! ✖` (`helpers_2/ ✖`, `DUPLICADO ✖`, `SEM PADRÃO ✖`) | `CAÇA-ARQUIVOS NO CHUTE` → `CÓDIGO NO LUGAR ERRADO!` · `LUGAR ERRADO! ✖` | Whoosh + batida grave + buzzer |
| 13,0–38,7s | Virada `/how` | 4–8 | Na Casa de Explicação (`/how · MODELO MENTAL`), `SKILL HOW` apresenta `1. TRAJETO COMPLETO` (`ROTA -> SERVIÇO -> BANCO -> COOKIE`), `2. ORDEM E ESTADO`, `3. DONO DO CÓDIGO NOVO` (`src/auth/session.ts`) e limite `4. MODO LOCAL (MCODE)` (`PARCIAL / SÓ LOCAL`) | `SKILL HOW` · `1. TRAJETO COMPLETO` · `2. ORDEM E ESTADO` · `3. DONO DO CÓDIGO NOVO` · `4. MODO LOCAL (MCODE)` · `EXPLORE` | Whoosh + key clicks + stamps |
| 38,7–43,3s | Payoff | 9 | Luz dourada + painel verde `MODELO MENTAL PRONTO ✓` + `DONO CERTO DEFINIDO!` + totem `MAPA ✓ / DONO OK ✓` e selo `PRONTO ✓` caindo sobre o totem (f1160) | `MODELO MENTAL PRONTO ✓` · `DONO CERTO DEFINIDO!` · `MAPA ✓ / PRONTO ✓` | Stamp + chime cristalino |

## Look-Check obrigatório antes do render total
- [x] As 4 estações do trajeto (`ROTA`, `SERVIÇO`, `BANCO`, `COOKIE`) cabem com folga entre o título superior e o rodapé em `1080×1920`.
- [x] Personagens escalonados em profundidade (`Z = 0.72` / `1.02`) e `fxBurst` externos sem tampar textos nem o totem `EXPLORE`.
- [x] Rótulos em caixa alta, contraste reforçado e fontes `32px+` nítidos em `720×1280` e no totem da sala `how`.
