# principle-attack-the-premise — Pare de remendar e teste a suspeita

- **Skill:** `principle-attack-the-premise`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`43.73 s` · `4.44 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-attack-the-premise.mp4](../../../public/videos/principle-attack-the-premise.mp4) · [principle-attack-the-premise-poster.jpg](../../../public/videos/principle-attack-the-premise-poster.jpg)
- **Duração medida:** `43.73 s` (122 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-attack-the-premise · Teste a premissa antes`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-attack-the-premise quebra ciclos de remendos repetidos testando a hipótese por trás do erro.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o teste de login falha três vezes seguidas só no CI; o dev assume que o CI é lento e vai aumentando o timeout sem sucesso — até medir e ver que o relógio do container estava errado. (Ou otimiza algoritmo lento quando o gargalo era o tamanho do lote.)
- **Regra de ouro da skill (`skills.js`):** quando correções repetidas falham igual, explicitar e testar a premissa que o time assumiu antes de escrever outro patch (usada por `poteto-mode`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Três tentativas seguidas de consertar o teste de login e ele continua falhando na esteira!
2. Toda vez o time assume que o servidor está lento e aumenta mais um pouco o tempo de espera.
3. O erro não muda nada, só a pilha de remendos cresce.
4. O princípio attack the premise manda parar de chutar e atacar a própria suposição.
5. Primeiro, você escreve claro o que todo mundo está assumindo: a esteira roda devagar.
6. Depois, faz um teste rápido medindo o tempo real do passo que quebra.
7. A surpresa aparece na hora: o servidor não estava lento, o relógio do contêiner é que estava errado!
8. Com a premissa derrubada, o ajuste vai direto no relógio.
9. Falhou três vezes igual? Desconfie da sua certeza.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,0s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"TESTE DE LOGIN NO CI (#3)"` · `"Já é a terceira tentativa"`) | `FALHOU DE NOVO!` · `E SE A SUSPEITA FOR FALSA?` | Pluck atento |
| 5,0–13,8s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `CHUTANDO TIMEOUT` (`leftScreen`) e `HIPÓTESE NÃO TESTADA` (`rightScreen`); no frame `219`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `PILHA DE REMENDOS` → `MESMO ERRO #3! ✖` (`FALHOU IGUAL! ✖` / `ANDANDO EM CÍRCULO! ✖`) | Whoosh + batida grave + buzzer |
| 13,8–38,8s | Virada `/principle-attack-the-premise` | 4–8 | Em Praça dos Princípios (`/principle-attack-the-premise`), `mainScreen` + `statusScreen` percorrem `ATTACK THE PREMISE`, `1. ESCREVE A PREMISSA`, `2. MEDE O PASSO QUE QUEBRA` e `3. PREMISSA DERRUBADA!`; no frame `1047` (`step6`) muda para esmeralda `CERTEZA TESTADA ✓` | `ATTACK THE PREMISE` · `1. ESCREVE A PREMISSA` · `2. MEDE O PASSO QUE QUEBRA` · `3. PREMISSA DERRUBADA!` → `CERTEZA TESTADA ✓` | Whoosh + stamps + key clicks |
| 38,8–43.73s | Payoff | 9 | No frame `1164` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `SEM REMENDOS ✓` | `CERTEZA TESTADA ✓` · `SEM REMENDOS ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-attack-the-premise` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`CHUTANDO TIMEOUT`) e `rightScreen` (`HIPÓTESE NÃO TESTADA`) legíveis antes e depois do impacto (`frame 219`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `CERTEZA TESTADA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
