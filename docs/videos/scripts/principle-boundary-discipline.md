# principle-boundary-discipline — Portaria na borda, paz no miolo

- **Skill:** `principle-boundary-discipline`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.8/10 · 1 rodada)` (`44.17 s` · `4.57 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-boundary-discipline.mp4](../../../public/videos/principle-boundary-discipline.mp4) · [principle-boundary-discipline-poster.jpg](../../../public/videos/principle-boundary-discipline-poster.jpg)
- **Duração medida:** `44.17 s` (112 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-boundary-discipline · Valida na borda`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-boundary-discipline valida dados externos e tipos do framework na entrada do sistema para manter o miolo em funções puras.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** `totalPedido` checa `if (!pedido) return 0` em três lugares diferentes no meio da regra de negócio, e `criarPedido` vaza o objeto `Request` do Express pela API inteira.
- **Regra de ouro da skill (`skills.js`):** validar e converter dados externos (e mapear tipos do framework para tipos de domínio) uma única vez na borda do sistema, mantendo o miolo em funções puras.

## Texto falado (`script.txt` — 1 frase por linha)
1. Olha essa função de cálculo: três checagens de nulo espalhadas lá no miolo!
2. E pior: uma função de negócio recebendo o request inteiro do servidor HTTP.
3. Misturar validação externa com regra interna deixa o código cheio de guarda repetida.
4. O princípio boundary discipline bota segurança na porta e paz lá dentro.
5. Primeiro, valide e converta o dado bruto uma única vez na entrada do sistema.
6. Mapeie objetos do framework para tipos limpos do seu próprio domínio.
7. Dentro do miolo, remova checagens redundantes e escreva funções puras fáceis de testar.
8. Se entrou pela portaria com crachá, lá dentro ninguém pede documento de novo.
9. Valide na borda e deixe o coração do código respirar!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,7s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"totalPedido() CHEIA DE NULO"` · `"3 if (!pedido) no miolo!"`) | `3 GUARDAS NO MEIO?` · `E ESSE REQUEST HTTP AÍ?` | Pluck atento |
| 4,7–15,6s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `GUARDAS REPETIDAS` (`leftScreen`) e `EXPRESS VAZANDO` (`rightScreen`); no frame `219`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `VALIDAÇÃO MISTURADA NO MIOLO` → `REQUEST NO DOMÍNIO! ✖` (`MIOLO POLUÍDO! ✖` / `LÓGICA PRESA! ✖`) | Whoosh + batida grave + buzzer |
| 15,6–40,1s | Virada `/principle-boundary-discipline` | 4–8 | Em Bairro da Execução (`/principle-boundary-discipline`), `mainScreen` + `statusScreen` percorrem `BOUNDARY DISCIPLINE`, `1. VALIDA NA PORTA`, `2. MAPEIA P/ SEU DOMÍNIO` e `3. MIOLO PURO E LIMPO`; no frame `1061` (`step6`) muda para esmeralda `BORDA FORTE, MIOLO PURO ✓` | `BOUNDARY DISCIPLINE` · `1. VALIDA NA PORTA` · `2. MAPEIA P/ SEU DOMÍNIO` · `3. MIOLO PURO E LIMPO` → `BORDA FORTE, MIOLO PURO ✓` | Whoosh + stamps + key clicks |
| 40,1–44.17s | Payoff | 9 | No frame `1203` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `ARQUITETURA LIMPA ✓` | `BORDA FORTE, MIOLO PURO ✓` · `ARQUITETURA LIMPA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-boundary-discipline` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`GUARDAS REPETIDAS`) e `rightScreen` (`EXPRESS VAZANDO`) legíveis antes e depois do impacto (`frame 219`) sem cobrir `devB`.
- [x] Palco `Bairro da Execução` (`#5b9bd5`), pedestal `statusScreen`, painel final `BORDA FORTE, MIOLO PURO ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
