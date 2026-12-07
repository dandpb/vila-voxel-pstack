# principle-explain-the-number — O speedup de 4x que era cache

- **Skill:** `principle-explain-the-number`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.8/10 · 1 rodada)` (`44.47 s` · `4.51 MB` · `-14.0 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-explain-the-number.mp4](../../../public/videos/principle-explain-the-number.mp4) · [principle-explain-the-number-poster.jpg](../../../public/videos/principle-explain-the-number-poster.jpg)
- **Duração medida:** `44.47 s` (117 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-explain-the-number · Explica o porquê do número`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-explain-the-number obriga a descartar falsos ganhos (erro, cache, atalho) e apontar dispersão e limitador antes de concluir um benchmark.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o agente comemora que uma busca ficou 4x mais rápida, mas parte das requisições caiu em erro, bateu em cache ou nem passou pelo caminho novo.
- **Regra de ouro da skill (`skills.js`):** antes de medir ou reportar, definir qual resultado muda a decisão, listar e descartar o que mais o número pode medir, e reportar execuções, dispersão e o fator limitador real.

## Texto falado (`script.txt` — 1 frase por linha)
1. Otimizei a busca! Ficou quatro vezes mais rápida neste gráfico aqui!
2. Aí alguém abre o log e descobre que metade das chamadas deu erro ou bateu em cache.
3. Medir rápido sem entender o que causou o número faz você celebrar bug disfarçado.
4. O princípio explain the number exige explicação antes da conclusão.
5. Primeiro, defina antes de medir qual resultado muda a decisão e o que é só ruído.
6. Liste tudo que o número pode estar medindo, como cache, falha ou atalho.
7. Descarte cada hipótese com evidência e rode repetições para ver a dispersão real.
8. Ao reportar, mostre contagem de execuções, variação e qual recurso limita a velocidade.
9. Sem explicar o porquê, um número bonito não vale nada!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,3s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"GRÁFICO VERDE DE BUSCA!"` · `"Troféu subindo com confete"`) | `4x MAIS RÁPIDO?` · `MAS O QUE ELE MEDIU DE VERDADE?` | Pluck atento |
| 5,3–15,4s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `50% DE ERRO 500` (`leftScreen`) e `CACHE QUENTE` (`rightScreen`); no frame `227`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `NÚMERO SEM EXPLICAÇÃO` → `ERA BUG E CACHE! ✖` (`TROFÉU MURCHO! ✖` / `CELEBROU BUG! ✖`) | Whoosh + batida grave + buzzer |
| 15,4–40,3s | Virada `/principle-explain-the-number` | 4–8 | Em Bairro da Execução (`/principle-explain-the-number`), `mainScreen` + `statusScreen` percorrem `EXPLAIN THE NUMBER`, `1. CRITÉRIO ANTES`, `2. DESCARTA FALSOS GANHOS` e `3. REPORTA LIMITADOR`; no frame `1031` (`step6`) muda para esmeralda `NÚMERO COM PROVA ✓` | `EXPLAIN THE NUMBER` · `1. CRITÉRIO ANTES` · `2. DESCARTA FALSOS GANHOS` · `3. REPORTA LIMITADOR` → `NÚMERO COM PROVA ✓` | Whoosh + stamps + key clicks |
| 40,3–44.47s | Payoff | 9 | No frame `1210` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `BENCHMARK SÉRIO ✓` | `NÚMERO COM PROVA ✓` · `BENCHMARK SÉRIO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-explain-the-number` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`50% DE ERRO 500`) e `rightScreen` (`CACHE QUENTE`) legíveis antes e depois do impacto (`frame 227`) sem cobrir `devB`.
- [x] Palco `Bairro da Execução` (`#5b9bd5`), pedestal `statusScreen`, painel final `NÚMERO COM PROVA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
