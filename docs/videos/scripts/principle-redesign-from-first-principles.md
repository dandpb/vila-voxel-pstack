# principle-redesign-from-first-principles — Redesenhar em vez de remendar

- **Skill:** `principle-redesign-from-first-principles`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`44.23 s` · `4.49 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-redesign-from-first-principles.mp4](../../../public/videos/principle-redesign-from-first-principles.mp4) · [principle-redesign-from-first-principles-poster.jpg](../../../public/videos/principle-redesign-from-first-principles-poster.jpg)
- **Duração medida:** `44.23 s` (121 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-redesign-from-first-principles · Pense do zero`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-redesign-from-first-principles remodela o sistema como se o requisito novo existisse desde o começo.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** uma agenda foi feita para eventos de data única; quando chegam eventos recorrentes, o time quer enfiar um campo extra por cima do modelo antigo (ou colocar uma classe extra em 40 seletores CSS para tema escuro).
- **Regra de ouro da skill (`skills.js`):** redesenhar o modelo como se o requisito novo tivesse sido fundamental desde o início, propagando tipos, docs e exemplos (usada por `poteto-mode`, `arena` e `no-comments`).

## Texto falado (`script.txt` — 1 frase por linha)
1. A agenda do sistema só conhecia eventos com uma única data fixa.
2. Agora o cliente pediu eventos que se repetem toda semana, e alguém quer só encaixar um campo extra ali no meio.
3. Cada regra nova vira gambiarra em cima de um desenho que nasceu para outra coisa.
4. O princípio redesign from first principles troca o encaixe forçado por um recomeço limpo.
5. Primeiro, você lê todos os pontos que tocam naquela agenda para entender o todo.
6. Depois pergunta: como esse modelo seria se repetição existisse desde o primeiro dia?
7. A data única vira uma agenda com regras e ocorrências de fábrica.
8. O código, os tipos e os exemplos acompanham o novo desenho sem remendo.
9. Requisito mudou o centro? Redesenhe a base.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,0s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"AGENDA DE DATA FIXA"` · `"Chegou evento recorrente"`) | `SÓ UMA DATA?` · `VAI ENCAIXAR NA MARRA?` | Pluck atento |
| 4,0–15,3s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `CAMPO EXTRA TORTO` (`leftScreen`) e `REMENDO ACUMULADO` (`rightScreen`); no frame `210`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `ENCAIXE FORÇADO NO ANTIGO` → `GAMBIARRA NOVA! ✖` (`BASE RACHADA! ✖` / `NÃO ESCALA! ✖`) | Whoosh + batida grave + buzzer |
| 15,3–39,8s | Virada `/principle-redesign-from-first-principles` | 4–8 | Em Praça dos Princípios (`/principle-redesign-from-first-principles`), `mainScreen` + `statusScreen` percorrem `FIRST PRINCIPLES`, `1. LÊ O TODO ANTES`, `2. DESENHO DO DIA ZERO` e `3. PROPAGA SEM REMENDO`; no frame `1052` (`step6`) muda para esmeralda `BASE REDESENHADA ✓` | `FIRST PRINCIPLES` · `1. LÊ O TODO ANTES` · `2. DESENHO DO DIA ZERO` · `3. PROPAGA SEM REMENDO` → `BASE REDESENHADA ✓` | Whoosh + stamps + key clicks |
| 39,8–44.23s | Payoff | 9 | No frame `1195` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `DESENHO LIMPO ✓` | `BASE REDESENHADA ✓` · `DESENHO LIMPO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-redesign-from-first-principles` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`CAMPO EXTRA TORTO`) e `rightScreen` (`REMENDO ACUMULADO`) legíveis antes e depois do impacto (`frame 210`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `BASE REDESENHADA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
