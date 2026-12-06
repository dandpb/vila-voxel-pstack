# no-comments — Comentário que mente vai fora; aviso sério vira trava

- **Skill:** `no-comments`
- **Bairro:** Oficina de Código e Texto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~36–40 s (121 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Etiqueta verde `"AUMENTA O BUFFER"` colada numa caixa de código escrita `formatDate()` | `COMENTÁRIO QUE MENTE` | Buzzer de mentira |
| 4–12s | Problema | 2 | Corrente com placa `"DO NOT REMOVE"` prende uma engrenagem parada enquanto dois devs coçam a cabeça | `AVISO MISTERIOSO` | Corrente rangendo |
| 12–31s | Virada `/no-comments` | 3–8 | Pente `/no-comments` arranca etiqueta falsa do diff; aponta lanterna `/why` na corrente, revela o motivo e oferece 3 travas (`TIPO`, `TESTE`, `LINT CI`); após joinha do dev, instala `TESTE` no lugar da corrente; nota discreta `SEM SUBAGENTE COMMENT-SICKO` | `1. CONFIRA O DIFF` · `2. RODA /WHY` · `3. VIRA CHECK` | Rasgo de etiqueta + clique de trava |
| 31–39s | Payoff | 9 | Código limpo sem etiquetas inúteis e sinal verde `TESTE ATIVO` ao lado | `CÓDIGO LIMPO E SEGURO` | Ding limpo |

## Look-Check obrigatório antes do render total
- [ ] Etiqueta `"AUMENTA O BUFFER"` e caixa `formatDate()` grandes e sem sobrepor o título `COMENTÁRIO QUE MENTE`.
- [ ] Os 3 botões de trava (`TIPO`, `TESTE`, `LINT CI`) dispostos com margem horizontal segura em `1080×1920`.
- [ ] Nota `SEM SUBAGENTE COMMENT-SICKO` posicionada na faixa inferior sem colidir com o card `CÓDIGO LIMPO E SEGURO`.
