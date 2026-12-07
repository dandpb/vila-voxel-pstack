# principle-encode-lessons-in-structure — Regra em código, não no README

- **Skill:** `principle-encode-lessons-in-structure`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 1 rodada)` (`42.77 s` · `4.42 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-encode-lessons-in-structure.mp4](../../../public/videos/principle-encode-lessons-in-structure.mp4) · [principle-encode-lessons-in-structure-poster.jpg](../../../public/videos/principle-encode-lessons-in-structure-poster.jpg)
- **Duração medida:** `42.77 s` (114 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-encode-lessons-in-structure · Lição vira lint`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-encode-lessons-in-structure transforma avisos ignorados do README em regras automáticas de lint e checks no CI.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** toda semana alguém esquece de validar o corpo da requisição ou de fechar a conexão do banco no fim do script; o time cola mais um aviso no `README` que ninguém lê e o bug volta na sprint seguinte.
- **Regra de ouro da skill (`skills.js`):** transformar lições recorrentes em estrutura executável (lint, flag, check de CI que falha sozinho) e remover o texto redundante.

## Texto falado (`script.txt` — 1 frase por linha)
1. Mais um aviso em letras garrafais no README: nunca esqueça de validar a requisição!
2. Na semana seguinte, outro dev ignora o texto e derruba a gravação de novo.
3. Documentar erro recorrente em parágrafo bonito é enxugar gelo com guardanapo.
4. O princípio encode lessons in structure tira a regra do texto e joga no código.
5. Primeiro, transforme a lição em regra de lint com mensagem clara do erro.
6. Depois, rode num arquivo errado e veja o check travar o merge sozinho.
7. Por fim, apague a instrução repetida do manual para não poluir a leitura.
8. Assim, até quem nunca abriu a documentação fica protegido na hora.
9. Não peça atenção de humano quando uma trava automática resolve!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,0s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"“NUNCA ESQUEÇA DE VALIDAR!”"` · `"Colado em letras garrafais"`) | `AVISO NO README?` · `QUEM VAI LER ISSO AMANHÃ?` | Pluck atento |
| 5,0–14,7s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `TEXTO NO README` (`leftScreen`) e `ENXUGAR GELO` (`rightScreen`); no frame `215`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `LIÇÃO PRESA EM PROSA` → `NINGUÉM LÊ AVISO! ✖` (`MESMO ERRO DE NOVO! ✖` / `BUG RECORRENTE! ✖`) | Whoosh + batida grave + buzzer |
| 14,7–38,3s | Virada `/principle-encode-lessons-in-structure` | 4–8 | Em Bairro da Execução (`/principle-encode-lessons-in-structure`), `mainScreen` + `statusScreen` percorrem `ENCODE IN STRUCTURE`, `1. TRANSFORMA EM LINT`, `2. CHECK TRAVA O MERGE` e `3. LIMPA DO MANUAL`; no frame `1015` (`step6`) muda para esmeralda `TRAVA AUTOMÁTICA ✓` | `ENCODE IN STRUCTURE` · `1. TRANSFORMA EM LINT` · `2. CHECK TRAVA O MERGE` · `3. LIMPA DO MANUAL` → `TRAVA AUTOMÁTICA ✓` | Whoosh + stamps + key clicks |
| 38,3–42.77s | Payoff | 9 | No frame `1148` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `PROTEÇÃO REAL ✓` | `TRAVA AUTOMÁTICA ✓` · `PROTEÇÃO REAL ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-encode-lessons-in-structure` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`TEXTO NO README`) e `rightScreen` (`ENXUGAR GELO`) legíveis antes e depois do impacto (`frame 215`) sem cobrir `devB`.
- [x] Palco `Bairro da Execução` (`#5b9bd5`), pedestal `statusScreen`, painel final `TRAVA AUTOMÁTICA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
