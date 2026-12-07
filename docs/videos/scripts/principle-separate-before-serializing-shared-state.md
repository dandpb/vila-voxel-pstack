# principle-separate-before-serializing-shared-state — Dois agentes, um state.json

- **Skill:** `principle-separate-before-serializing-shared-state`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.8/10 · 1 rodada)` (`42.37 s` · `4.42 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-separate-before-serializing-shared-state.mp4](../../../public/videos/principle-separate-before-serializing-shared-state.mp4) · [principle-separate-before-serializing-shared-state-poster.jpg](../../../public/videos/principle-separate-before-serializing-shared-state-poster.jpg)
- **Duração medida:** `42.37 s` (117 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-separate-before-serializing-shared-state · Separa antes do lock`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-separate-before-serializing-shared-state elimina conflitos de escrita dando arquivos ou branches próprias antes de recorrer a locks.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** dois agentes escrevem ao mesmo tempo no mesmo `state.json` (ou disputam a mesma branch `main`), sobrescrevendo os campos um do outro; tentar resolver direto com lock cria fila e gargalo.
- **Regra de ouro da skill (`skills.js`):** eliminar o compartilhamento de escrita primeiro (arquivo, diretório ou branch por agente) e juntar os resultados na leitura; só serializar acesso quando o recurso compartilhado for invariante real.

## Texto falado (`script.txt` — 1 frase por linha)
1. Dois agentes trabalhando rápido no mesmo arquivo de estado. O que pode dar errado?
2. Um grava a tarefa A, o outro sobrescreve na mesma hora e apaga tudo!
3. Aí o time tenta resolver com fila e trava todo mundo esperando um lock.
4. O princípio separate before serializing shared state ataca a raiz da briga.
5. Primeiro, elimine o compartilhamento dando um arquivo ou branch exclusiva para cada agente.
6. Ninguém escreve no território do outro durante a execução paralela.
7. Só na hora da leitura final é que os resultados se juntam num ponto claro.
8. Apenas quando o recurso único for inevitável você cria um lock de verdade.
9. Não faça fila na porta estreita: dê uma mesa para cada um!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,3s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"MESA ESTREITA: state.json"` · `"Ambos gravam ao mesmo tempo"`) | `2 AGENTES, 1 ARQUIVO` · `O QUE PODE DAR ERRADO?` | Pluck atento |
| 5,3–14,6s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `APAGA O DO COLEGA` (`leftScreen`) e `FILA NO LOCK` (`rightScreen`); no frame `223`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `ESCRITA COMPARTILHADA` → `SOBRESCREVE OU TRAVA! ✖` (`PERDEU A TAREFA A! ✖` / `FILA NA PORTA! ✖`) | Whoosh + batida grave + buzzer |
| 14,6–37,9s | Virada `/principle-separate-before-serializing-shared-state` | 4–8 | Em Bairro da Execução (`/principle-separate-before-serializing-shared-state`), `mainScreen` + `statusScreen` percorrem `SEPARATE SHARED STATE`, `1. SEPARA O DESTINO`, `2. PARALELO SEM TRAVA` e `3. JUNTA NA LEITURA`; no frame `993` (`step6`) muda para esmeralda `MESA PRÓPRIA, ZERO FILA ✓` | `SEPARATE SHARED STATE` · `1. SEPARA O DESTINO` · `2. PARALELO SEM TRAVA` · `3. JUNTA NA LEITURA` → `MESA PRÓPRIA, ZERO FILA ✓` | Whoosh + stamps + key clicks |
| 37,9–42.37s | Payoff | 9 | No frame `1137` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `ESCALA LIMPA ✓` | `MESA PRÓPRIA, ZERO FILA ✓` · `ESCALA LIMPA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-separate-before-serializing-shared-state` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`APAGA O DO COLEGA`) e `rightScreen` (`FILA NO LOCK`) legíveis antes e depois do impacto (`frame 223`) sem cobrir `devB`.
- [x] Palco `Bairro da Execução` (`#5b9bd5`), pedestal `statusScreen`, painel final `MESA PRÓPRIA, ZERO FILA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
