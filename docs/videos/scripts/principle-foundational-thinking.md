# principle-foundational-thinking — Tipos e dados antes da lógica

- **Skill:** `principle-foundational-thinking`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`43.97 s` · `4.60 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-foundational-thinking.mp4](../../../public/videos/principle-foundational-thinking.mp4) · [principle-foundational-thinking-poster.jpg](../../../public/videos/principle-foundational-thinking-poster.jpg)
- **Duração medida:** `43.97 s` (116 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-foundational-thinking · Estrutura antes da lógica`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-foundational-thinking escolhe estruturas e tipos centrais pelo caminho dominante antes de escrever código.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** a listagem filtra pedidos por cliente e data, enquanto o detalhe lê por id, mas o time guarda tudo em listas soltas e varre em memória; em outro caso, dois workers escrevem no mesmo cache e a tentação é enfiar um lock.
- **Regra de ouro da skill (`skills.js`):** definir os tipos e as estruturas centrais antes da lógica, escolhendo pelo caminho de acesso dominante e decidindo o que vem primeiro (chamada por `poteto-mode` e `figure-it-out`).

## Texto falado (`script.txt` — 1 frase por linha)
1. A tela precisa filtrar pedidos por cliente e data bem rápido.
2. Mas o time jogou tudo numa lista gigante e varre o array inteiro a cada clique.
3. Pior ainda quando dois processos dividem o mesmo cache e alguém corre para colocar uma trava.
4. É assim que nasce código lento e cheio de remendo.
5. O princípio foundational thinking inverte essa ordem antes da primeira linha de lógica.
6. Primeiro, você mapeia o caminho que mais importa no sistema.
7. Depois, cria um mapa por cliente já ordenado por data.
8. Se dois processos competem, você isola um cache para cada processo.
9. A lista completa fica guardada só para exportar relatórios.
10. Acertou a estrutura na base? A lógica inteira fica simples.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–3,7s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"PEDIDOS POR CLIENTE E DATA"` · `"Precisa responder em milissegundos"`) | `FILTRO LENTO?` · `POR QUE TRAVA TANTO?` | Pluck atento |
| 3,7–16,9s | Problema | 2–4 | No escritório (`stage2`), `devB` diante dos painéis `LISTA ÚNICA GIGANTE` (`leftScreen`) e `CACHE DIVIDIDO` (`rightScreen`); no frame `173`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `ESTRUTURA ERRADA NA BASE` → `LÓGICA VIRA REMENDO! ✖` (`VARRE TUDO LENTO! ✖` / `CARRO NA FRENTE! ✖`) | Whoosh + batida grave + buzzer |
| 16,9–38,6s | Virada `/principle-foundational-thinking` | 5–9 | Em Praça dos Princípios (`/principle-foundational-thinking`), `mainScreen` + `statusScreen` percorrem `FOUNDATIONAL THINKING`, `1. ACESSO DOMINANTE`, `2. MAPA POR CLIENTE` e `3. CACHE ISOLADO`; no frame `1038` (`step6`) muda para esmeralda `BASE CERTA PRIMEIRO ✓` | `FOUNDATIONAL THINKING` · `1. ACESSO DOMINANTE` · `2. MAPA POR CLIENTE` · `3. CACHE ISOLADO` → `BASE CERTA PRIMEIRO ✓` | Whoosh + stamps + key clicks |
| 38,6–43.97s | Payoff | 10 | No frame `1157` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `ESTRUTURA SÓLIDA ✓` | `BASE CERTA PRIMEIRO ✓` · `ESTRUTURA SÓLIDA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-foundational-thinking` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`LISTA ÚNICA GIGANTE`) e `rightScreen` (`CACHE DIVIDIDO`) legíveis antes e depois do impacto (`frame 173`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `BASE CERTA PRIMEIRO ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
