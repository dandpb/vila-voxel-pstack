# reflect — O que aprendemos hoje não pode evaporar

- **Skill:** `reflect`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`44.43 s` · `4.06 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [reflect.mp4](../../../public/videos/reflect.mp4) · [reflect-poster.jpg](../../../public/videos/reflect-poster.jpg)
- **Duração medida:** `44.43 s` (119 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `reflect · Sessão vira melhoria`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /reflect minera lições duráveis da conversa e propõe edições com aprovação prévia, detalhando o limite de destino do Cursor.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** durante uma sessão longa, o dev corrigiu o agente três vezes por rodar teste unitário em vez do app real, ou tropeça toda semana no mesmo erro de formatação em `docs/*.md`, e tudo se perde quando o chat acaba.
- **Regra de ouro da skill (`skills.js`):** varrer a transcrição atrás de correções, comandos descobertos e checagens puladas; filtrar o que ainda vale em seis meses (descartando SHA e versão); mandar checagens mecânicas para backlog de lint/script; apresentar `Aceito`, `Rejeitado` e `Backlog` esperando aprovação explícita (nunca editar `plugins/cache/` nem abrir PR sozinho).
- **Limitação a respeitar (`parcial`):** as edições de destino miram `.cursor/skills/` e `~/.cursor/skills/`, pastas que o MiniMax Code não usa como destino automático.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você corrigiu o agente três vezes na mesma sessão porque ele rodou o teste errado.
2. Quando o chat fecha, a lição evapora e amanhã você repete a mesma bronca.
3. A skill reflect minera a conversa em busca de aprendizados duráveis para suas skills.
4. Primeiro, ela separa correções suas, comandos descobertos e checagens puladas no caminho.
5. Descarta detalhes que envelhecem rápido, como versão ou hash, e manda erros repetitivos para virarem lint.
6. O que sobra vira lista de Aceito, Rejeitado e Backlog com o destino exato, esperando sua aprovação.
7. Vale lembrar que a edição automática na pasta de skills do Cursor não ocorre no MiniMax Code.
8. Nada muda sem seu aval, e a sessão de hoje melhora a de amanhã.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,7s | Gancho | 1 | Monitor na praça exibe `3X O MESMO ERRO?` (`RODOU O TESTE ERRADO` · `Você corrigiu de novo...` · `VAI EVAPORAR?`) | `3X O MESMO ERRO?` · `VAI EVAPORAR?` | Pluck atento |
| 4,7–9,7s | Problema | 2 | No escritório, `CHAT FECHOU` e `DIA SEGUINTE` escalam no frame 207 para alarme vermelho `MESMO ERRO AMANHÃ! ✖` / `TROPEÇOU DE NOVO! ✖` | `LIÇÃO EVAPORA NO CHAT` → `MESMO ERRO AMANHÃ! ✖` | Whoosh + batida grave + buzzer |
| 9,7–39,7s | Virada `/reflect` | 3–7 | Na Torre do Modo (`/reflect · MODO`), exibe `SKILL REFLECT`, `1. MINERA O HISTÓRICO`, `2. FILTRA O DURÁVEL` e `3. ESPERA APROVAÇÃO` (`Aceito \| Rejeitado \| Backlog` 🔒), enquanto o totem indica `PARCIAL / ESPERA / SEU AVAL` | `SKILL REFLECT` · `1. MINERA O HISTÓRICO` · `2. FILTRA O DURÁVEL` · `3. ESPERA APROVAÇÃO` | Whoosh + key clicks + stamps |
| 39,7–44,4s | Payoff | 8 | No frame 1191 vira esmeralda `HOJE ENSINA AMANHÃ ✓` (`✖ MCode: sem .cursor/skills` · `ZERO BRONCA REPETIDA ✓`) + selo `PRONTO ✓` | `HOJE ENSINA AMANHÃ ✓` · `ZERO BRONCA REPETIDA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Seções `Aceito | Rejeitado | Backlog` e `1. MINERA O HISTÓRICO` organizadas com folga dentro das bordas de `1080×1920`.
- [x] Transições sem sobreposição sobre a legenda do topo no Ato 2 nem nas trocas da Torre do Modo.
- [x] Cadeado e status `PARCIAL / ESPERA / SEU AVAL` nítidos em `720×1280` e no totem 3D.
