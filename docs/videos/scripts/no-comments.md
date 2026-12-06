# no-comments — Comentário que mente vai fora; aviso sério vira trava

- **Skill:** `no-comments`
- **Bairro:** Oficina de Código e Texto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.7/10 · 1 rodada)` (`43.37 s` · `4.18 MB` · `-14.6 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [no-comments.mp4](../../../public/videos/no-comments.mp4) · [no-comments-poster.jpg](../../../public/videos/no-comments-poster.jpg)
- **Duração medida:** `43.37 s` (121 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `no-comments · Limpa código antes do review`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /no-comments apaga comentários falsos e converte avisos do tipo do not remove em checagens verificáveis, explicando a falta do subagente do Cursor.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um comentário afirma *"aumenta o buffer"* ao lado de código que nem toca em buffer; e um *"do not remove"* segura uma linha misteriosa que ninguém entende nem consegue remover.
- **Regra de ouro da skill (`skills.js`):** conferir cada comentário do diff contra os símbolos reais, deletar o que mente ou repete o código, rodar `/why` em restrições misteriosas, propor o check mais barato (tipo, teste ou lint de CI) e só remover o aviso após aprovação do dono.
- **Limitação a respeitar (`parcial`):** depende do subagente `comment-sicko` e de spawn com `subagent_type` do Cursor; no MiniMax Code a revisão acontece direto na própria sessão com os mesmos critérios.

## Texto falado (`script.txt` — 1 frase por linha)
1. Esse comentário diz que aumenta o buffer, mas o código ao lado nem toca em buffer!
2. E aquele aviso de não remova trava uma linha que ninguém entende mais.
3. A skill no comments passa um pente fino nos comentários antes da revisão.
4. Primeiro, confere o diff e apaga o que mente ou só repete o código.
5. Quando acha um aviso de restrição, usa a skill why para descobrir o motivo real.
6. Depois, propõe trocar o recado por tipo forte, teste ou lint de CI.
7. Você aprova, a trava entra e o comentário sai sem perder a segurança.
8. Sem o subagente comment sicko do Cursor, o MiniMax Code roda os mesmos critérios na sessão.
9. Comentário falso sai; regra séria vira checagem automática.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,9s | Gancho | 1 | Monitor na praça exibe `AUMENTA O BUFFER?` (`NO FORMATDATE()?!` · `Comentário mente sobre código` · `E O “DO NOT REMOVE”?`) | `AUMENTA O BUFFER?` · `NO FORMATDATE()?!` | Pluck atento |
| 4,9–9,1s | Problema | 2 | No escritório, `MENTIRA NO DIFF` e `DO NOT REMOVE` escalam no frame 201 para alarme vermelho `ENGANA A REVISÃO! ✖` / `TRAVADO NO ESCURO! ✖` | `COMENTÁRIO FALSO OU PRESO` → `ENGANA A REVISÃO! ✖` | Whoosh + batida grave + buzzer |
| 9,1–38,6s | Virada `/no-comments` | 3–8 | Na Oficina (`/no-comments · OFICINA`), exibe `SKILL NO-COMMENTS`, `1. PENTE FINO NO DIFF`, `2. RODA /WHY NA TRAVA` (`Tipo \| Teste \| Lint CI ✓`) e `3. MODO LOCAL (MCODE)` (`✖ Sem comment-sicko do Cursor`), com totem `PARCIAL / NA SESSÃO / MESMA REGRA` | `SKILL NO-COMMENTS` · `1. PENTE FINO NO DIFF` · `2. RODA /WHY NA TRAVA` · `3. MODO LOCAL (MCODE)` | Whoosh + key clicks + stamps |
| 38,6–43,4s | Payoff | 9 | No frame 1159 vira esmeralda `CÓDIGO LIMPO ✓` (`Regra séria vira teste no CI ✓` · `CHECAGEM AUTOMÁTICA ✓`) + selo `PRONTO ✓` | `CÓDIGO LIMPO ✓` · `CHECAGEM AUTOMÁTICA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Monitor `NO FORMATDATE()?!` e cabeçalho sem sobrepor texto nem atores em `1080×1920`.
- [x] Painel `2. RODA /WHY NA TRAVA` (`Tipo | Teste | Lint CI ✓`) centralizado com margem segura em toda a cena.
- [x] Aviso de modo local `PARCIAL / NA SESSÃO` e card `CÓDIGO LIMPO ✓` legíveis no totem da sala `no-comments`.
