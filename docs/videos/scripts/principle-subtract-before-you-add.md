# principle-subtract-before-you-add — Limpa o morto antes do novo

- **Skill:** `principle-subtract-before-you-add`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`44.50 s` · `4.54 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-subtract-before-you-add.mp4](../../../public/videos/principle-subtract-before-you-add.mp4) · [principle-subtract-before-you-add-poster.jpg](../../../public/videos/principle-subtract-before-you-add-poster.jpg)
- **Duração medida:** `44.50 s` (122 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-subtract-before-you-add · Apaga antes de somar`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-subtract-before-you-add remove código morto e redundâncias antes de adicionar qualquer recurso novo.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o cadastro já tem três validadores de e-mail e um campo experimental morto de apelido, e o time quer só adicionar o campo telefone em cima; ou o prompt de um agente repete a mesma instrução em três seções e num arquivo extra.
- **Regra de ouro da skill (`skills.js`):** remover código morto, campos abandonados e instruções ou validações redundantes antes de construir o recurso novo (usada por `poteto-mode`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Precisa colocar o campo telefone no cadastro, mas olha como está esse arquivo antes!
2. Já existem três validadores de e-mail diferentes e um campo de apelido que ninguém usa há meses.
3. Se você só sair somando o recurso novo em cima da bagunça, a dívida do projeto dobra.
4. O princípio subtract before you add manda faxinar primeiro, construir depois.
5. Antes de escrever a linha nova, você procura quem nunca mais é chamado e apaga sem dó.
6. Sai o validador morto, sai o campo abandonado e somem instruções repetidas.
7. Só quando a base fica enxuta é que o campo telefone entra no lugar certo.
8. O sistema ganha função nova e ainda termina menor do que começou.
9. Subtrair primeiro faz o novo nascer limpo.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,2s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"CADASTRO JÁ LOTADO"` · `"3 validadores + campo morto"`) | `+ TELEFONE AQUI?` · `VAI EMPILHAR POR CIMA?` | Pluck atento |
| 5,2–16,7s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `BLOCOS EMPOEIRADOS` (`leftScreen`) e `TEXTO DUPLICADO` (`rightScreen`); no frame `244`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `SOMA SOBRE BAGUNÇA` → `DÍVIDA DOBRADA! ✖` (`QUASE TOMBANDO! ✖` / `PESO MORTO! ✖`) | Whoosh + batida grave + buzzer |
| 16,7–41,9s | Virada `/principle-subtract-before-you-add` | 4–8 | Em Praça dos Princípios (`/principle-subtract-before-you-add`), `mainScreen` + `statusScreen` percorrem `SUBTRACT THEN ADD`, `1. PROCURA CÓDIGO MORTO`, `2. APAGA SEM DÓ` e `3. SOMA NA BASE ENXUTA`; no frame `1112` (`step6`) muda para esmeralda `NOVO E MAIS LEVE ✓` | `SUBTRACT THEN ADD` · `1. PROCURA CÓDIGO MORTO` · `2. APAGA SEM DÓ` · `3. SOMA NA BASE ENXUTA` → `NOVO E MAIS LEVE ✓` | Whoosh + stamps + key clicks |
| 41,9–44.50s | Payoff | 9 | No frame `1258` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `BASE ENXUTA ✓` | `NOVO E MAIS LEVE ✓` · `BASE ENXUTA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-subtract-before-you-add` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`BLOCOS EMPOEIRADOS`) e `rightScreen` (`TEXTO DUPLICADO`) legíveis antes e depois do impacto (`frame 244`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `NOVO E MAIS LEVE ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
