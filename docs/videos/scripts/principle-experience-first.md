# principle-experience-first — Quem usa manda mais que o banco

- **Skill:** `principle-experience-first`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`40.70 s` · `4.23 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-experience-first.mp4](../../../public/videos/principle-experience-first.mp4) · [principle-experience-first-poster.jpg](../../../public/videos/principle-experience-first-poster.jpg)
- **Duração medida:** `40.70 s` (117 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-experience-first · Menos tela, mais fluxo`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-experience-first prioriza o caminho de quem usa e corta recursos e erros obscuros.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** a tela de pedidos tem oito filtros só porque o banco tinha oito colunas, e o atendente gasta três cliques para achar o pedido de hoje; ou uma lib lança apenas `invalid config`, fazendo o colega caçar o campo errado por uma hora.
- **Regra de ouro da skill (`skills.js`):** preferir a experiência do usuário (ou de quem integra o código) à conveniência interna, pedindo menos recursos e entregando caminhos e mensagens claras (usada por `poteto-mode`).

## Texto falado (`script.txt` — 1 frase por linha)
1. O atendente só queria achar o pedido de hoje, mas precisa enfrentar oito filtros na tela!
2. Tudo aquilo existe só porque era fácil para o código expor cada coluna do banco.
3. Ou pior, uma biblioteca joga um erro genérico e o colega perde uma hora caçando qual campo quebrou.
4. O princípio experience first coloca quem usa no centro da decisão.
5. Primeiro, você acompanha o caminho real e marca onde a pessoa trava.
6. Depois, corta os sete filtros que ninguém pede e deixa um único filtro de data em um clique.
7. E nas falhas, escreve o nome exato do campo e do valor esperado.
8. Menos botões na tela, mais clareza para agir.
9. Código bom serve a quem usa.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,3s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"ATENDENTE SÓ QUER HOJE!"` · `"Tela lotada com 8 caixas"`) | `8 FILTROS PARA QUÊ?` · `POR QUE TANTO CLIQUE?` | Pluck atento |
| 5,3–16,0s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `3 CLIQUES POR PEDIDO` (`leftScreen`) e `ERRO GENÉRICO` (`rightScreen`); no frame `222`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `CONVENIÊNCIA DO BANCO` → `QUEM USA SOFRE! ✖` (`TRABALHO PARADO! ✖` / `SÓ ATRAPALHA! ✖`) | Whoosh + batida grave + buzzer |
| 16,0–37,9s | Virada `/principle-experience-first` | 4–8 | Em Praça dos Princípios (`/principle-experience-first`), `mainScreen` + `statusScreen` percorrem `EXPERIENCE FIRST`, `1. MEDE A TRILHA REAL`, `2. CORTA O EXCESSO` e `3. ERRO QUE GUIA`; no frame `1034` (`step6`) muda para esmeralda `1 CLIQUE, ZERO DÚVIDA ✓` | `EXPERIENCE FIRST` · `1. MEDE A TRILHA REAL` · `2. CORTA O EXCESSO` · `3. ERRO QUE GUIA` → `1 CLIQUE, ZERO DÚVIDA ✓` | Whoosh + stamps + key clicks |
| 37,9–40.70s | Payoff | 9 | No frame `1137` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `FLUXO LEVE ✓` | `1 CLIQUE, ZERO DÚVIDA ✓` · `FLUXO LEVE ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-experience-first` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`3 CLIQUES POR PEDIDO`) e `rightScreen` (`ERRO GENÉRICO`) legíveis antes e depois do impacto (`frame 222`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `1 CLIQUE, ZERO DÚVIDA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
