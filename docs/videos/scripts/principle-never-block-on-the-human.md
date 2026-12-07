# principle-never-block-on-the-human — Faz o reversível e mostra pronto

- **Skill:** `principle-never-block-on-the-human`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`44.77 s` · `4.57 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-never-block-on-the-human.mp4](../../../public/videos/principle-never-block-on-the-human.mp4) · [principle-never-block-on-the-human-poster.jpg](../../../public/videos/principle-never-block-on-the-human-poster.jpg)
- **Duração medida:** `44.77 s` (123 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-never-block-on-the-human · Age e mostra depois`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-never-block-on-the-human escolhe o caminho reversível e entrega pronto em vez de travar o fluxo com perguntas.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o pedido não especifica se a pasta se chama `src/` ou `source/`, e o agente para a sessão esperando resposta; ou encontra um import com letra trocada no build e congela tudo em vez de anotar e corrigir no bloco seguinte.
- **Regra de ouro da skill (`skills.js`):** seguir com o trabalho reversível usando a convenção mais sensata do repositório e mostrar o resultado claro para revisão humana, em vez de perguntar se pode fazer (usada por `poteto-mode` e `figure-it-out`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Você pediu para organizar o projeto, voltou vinte minutos depois e o agente não fez nada!
2. Ele travou tudo só para perguntar se a pasta devia se chamar src ou source.
3. Quando o agente para a cada dúvida pequena, você vira o gargalo do próprio trabalho.
4. O princípio never block on the human quebra essa trava na hora.
5. Se a decisão é fácil de desfazer, o agente escolhe o padrão mais curto e comum do projeto.
6. Move os arquivos, ajusta os caminhos e roda a compilação sem parar a esteira.
7. Se aparecer um erro pequeno, anota e corrige já na rodada seguinte.
8. No fim, entrega tudo pronto e explica a escolha para você só aprovar ou ajustar.
9. Trabalho reversível? Faz primeiro, mostra depois.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,6s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"VOLTOU E NADA FOI FEITO"` · `"Travou em 'src ou source?'"`) | `20 MIN PARADO?` · `VALE PARAR POR ISSO?` | Pluck atento |
| 5,6–15,6s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `TRAVADO NA DÚVIDA` (`leftScreen`) e `IMPORT QUEBRADO` (`rightScreen`); no frame `235`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `PERGUNTA REVERSÍVEL` → `GARGALO NO HUMANO! ✖` (`ESTEIRA CONGELADA! ✖` / `VOCÊ VIRA GARGALO! ✖`) | Whoosh + batida grave + buzzer |
| 15,6–39,7s | Virada `/principle-never-block-on-the-human` | 4–8 | Em Praça dos Princípios (`/principle-never-block-on-the-human`), `mainScreen` + `statusScreen` percorrem `NEVER BLOCK HUMAN`, `1. ESCOLHE O PADRÃO`, `2. EXECUTA SEM TRAVAR` e `3. CORRIGE NA RODADA`; no frame `1041` (`step6`) muda para esmeralda `FEITO E REVISÁVEL ✓` | `NEVER BLOCK HUMAN` · `1. ESCOLHE O PADRÃO` · `2. EXECUTA SEM TRAVAR` · `3. CORRIGE NA RODADA` → `FEITO E REVISÁVEL ✓` | Whoosh + stamps + key clicks |
| 39,7–44.77s | Payoff | 9 | No frame `1191` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `MOSTRA DEPOIS ✓` | `FEITO E REVISÁVEL ✓` · `MOSTRA DEPOIS ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-never-block-on-the-human` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`TRAVADO NA DÚVIDA`) e `rightScreen` (`IMPORT QUEBRADO`) legíveis antes e depois do impacto (`frame 235`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `FEITO E REVISÁVEL ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
