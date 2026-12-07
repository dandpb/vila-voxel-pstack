# principle-guard-the-context-window — O log de 40 MB na sala pequena

- **Skill:** `principle-guard-the-context-window`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 1 rodada)` (`44.27 s` · `4.48 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-guard-the-context-window.mp4](../../../public/videos/principle-guard-the-context-window.mp4) · [principle-guard-the-context-window-poster.jpg](../../../public/videos/principle-guard-the-context-window-poster.jpg)
- **Duração medida:** `44.27 s` (113 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-guard-the-context-window · Proteja a memória principal`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-guard-the-context-window delega logs pesados e varreduras para subagentes, mantendo só resumos limpos na conversa principal.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o build despeja 40 MB de log (ou uma varredura de 30 arquivos) direto na janela principal e o agente perde o fio do plano; com a memória sufocada, começa a alucinar.
- **Regra de ouro da skill (`skills.js`):** mandar o trabalho pesado para subagentes isolados e manter na conversa principal apenas resumos curtos, vereditos e caminhos para o arquivo completo.

## Texto falado (`script.txt` — 1 frase por linha)
1. O build falhou e despejou quarenta megas de log direto no chat principal!
2. No minuto seguinte, o agente já esqueceu o plano e começou a inventar código.
3. Encher a janela de contexto com lixo bruto deixa qualquer modelo tonto e caro.
4. O princípio guard the context window protege a memória principal como cofre.
5. Primeiro, mande logs gigantes e buscas pesadas para subagentes isolados.
6. Em varreduras grandes, divida em grupos pequenos e peça só vereditos curtos.
7. Na conversa principal, guarde apenas o resumo dos erros e o caminho do arquivo.
8. Assim o cérebro central continua leve, focado e lembrando de cada decisão.
9. Trabalho pesado vai para fora: na mesa principal só entra o resumo!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,5s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"LOG BRUTO DO BUILD INTEIRO"` · `"Despejado na janela principal"`) | `40 MB NO CHAT!` · `SOBROU ESPAÇO PARA PENSAR?` | Pluck atento |
| 4,5–14,2s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `LIXO BRUTO NA MESA` (`leftScreen`) e `JANELA SUFOCADA` (`rightScreen`); no frame `201`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `CONTEXTO SOTERRADO` → `ESQUECEU O PLANO! ✖` (`ALUCINOU NO CÓDIGO! ✖` / `MEMÓRIA LOTADA! ✖`) | Whoosh + batida grave + buzzer |
| 14,2–39,1s | Virada `/principle-guard-the-context-window` | 4–8 | Em Bairro da Execução (`/principle-guard-the-context-window`), `mainScreen` + `statusScreen` percorrem `GUARD CONTEXT WINDOW`, `1. SUBAGENTES ISOLADOS`, `2. LOTES COM VEREDITO` e `3. SÓ RESUMO + PATH`; no frame `1022` (`step6`) muda para esmeralda `MEMÓRIA LEVE E FOCADA ✓` | `GUARD CONTEXT WINDOW` · `1. SUBAGENTES ISOLADOS` · `2. LOTES COM VEREDITO` · `3. SÓ RESUMO + PATH` → `MEMÓRIA LEVE E FOCADA ✓` | Whoosh + stamps + key clicks |
| 39,1–44.27s | Payoff | 9 | No frame `1174` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `CONTEXTO SALVO ✓` | `MEMÓRIA LEVE E FOCADA ✓` · `CONTEXTO SALVO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-guard-the-context-window` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`LIXO BRUTO NA MESA`) e `rightScreen` (`JANELA SUFOCADA`) legíveis antes e depois do impacto (`frame 201`) sem cobrir `devB`.
- [x] Palco `Bairro da Execução` (`#5b9bd5`), pedestal `statusScreen`, painel final `MEMÓRIA LEVE E FOCADA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
