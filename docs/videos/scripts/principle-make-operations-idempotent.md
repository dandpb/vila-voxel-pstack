# principle-make-operations-idempotent — Caiu no meio? Roda de novo sem medo

- **Skill:** `principle-make-operations-idempotent`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 1 rodada)` (`44.83 s` · `4.60 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-make-operations-idempotent.mp4](../../../public/videos/principle-make-operations-idempotent.mp4) · [principle-make-operations-idempotent-poster.jpg](../../../public/videos/principle-make-operations-idempotent-poster.jpg)
- **Duração medida:** `44.83 s` (120 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-make-operations-idempotent · Roda 2x, mesmo efeito`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-make-operations-idempotent garante que jobs e envios retomem do estado exato após quedas sem duplicar trabalho.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um worker morre com status `processando` no meio do lote, ou a rede cai durante o envio de cobrança por e-mail; reexecutar o script duplica cobranças ou trava itens eternamente.
- **Regra de ouro da skill (`skills.js`):** fazer cada operação convergir ao mesmo estado final mesmo após quedas e retries (checar estado/ID antes de agir, expirar `processando` antigo por timeout, gravar em arquivo temporário e renomear no fim).

## Texto falado (`script.txt` — 1 frase por linha)
1. A rede piscou no meio do script de cobrança e ninguém sabe se o e-mail já foi!
2. O dev aperta rodar de novo e o cliente recebe três faturas idênticas na caixa.
3. Operação sem controle de estado transforma cada retry em desastre duplicado.
4. O princípio make operations idempotent faz o sistema convergir sempre ao mesmo lugar.
5. Primeiro, leia o estado atual antes de agir e registre um identificador único.
6. Se o processo cair e travar como pendente, recupere itens vencidos pelo tempo limite.
7. Grave saídas em arquivo temporário e só renomeie quando tudo terminar.
8. Agora você pode rodar o job uma, duas ou dez vezes sem medo.
9. Caiu no meio? Retoma exato de onde parou e entrega o mesmo resultado!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,1s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"REDE PISCOU NA COBRANÇA"` · `"E-mail já foi ou não foi?"`) | `CAIU NO MEIO!` · `SE RODAR DE NOVO...` | Pluck atento |
| 5,1–14,9s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `RODOU DE NOVO CEGO` (`leftScreen`) e `ESCRITA PELA METADE` (`rightScreen`); no frame `227`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `RETRY SEM ESTADO` → `3 FATURAS IGUAIS! ✖` (`DESASTRE DUPLICADO! ✖` / `DADO CORROMPIDO! ✖`) | Whoosh + batida grave + buzzer |
| 14,9–39,7s | Virada `/principle-make-operations-idempotent` | 4–8 | Em Bairro da Execução (`/principle-make-operations-idempotent`), `mainScreen` + `statusScreen` percorrem `OPS IDEMPOTENTES`, `1. LÊ ESTADO + ID ÚNICO`, `2. EXPIRA TRAVA ANTIGA` e `3. GRAVA ATÔMICO (.TMP)`; no frame `1059` (`step6`) muda para esmeralda `10X RETRY = 1 RESULTADO ✓` | `OPS IDEMPOTENTES` · `1. LÊ ESTADO + ID ÚNICO` · `2. EXPIRA TRAVA ANTIGA` · `3. GRAVA ATÔMICO (.TMP)` → `10X RETRY = 1 RESULTADO ✓` | Whoosh + stamps + key clicks |
| 39,7–44.83s | Payoff | 9 | No frame `1192` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `IDEMPOTENTE ✓` | `10X RETRY = 1 RESULTADO ✓` · `IDEMPOTENTE ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-make-operations-idempotent` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`RODOU DE NOVO CEGO`) e `rightScreen` (`ESCRITA PELA METADE`) legíveis antes e depois do impacto (`frame 227`) sem cobrir `devB`.
- [x] Palco `Bairro da Execução` (`#5b9bd5`), pedestal `statusScreen`, painel final `10X RETRY = 1 RESULTADO ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
