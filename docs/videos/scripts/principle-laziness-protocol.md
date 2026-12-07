# principle-laziness-protocol — A menor mudança que resolve

- **Skill:** `principle-laziness-protocol`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`44.80 s` · `4.53 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-laziness-protocol.mp4](../../../public/videos/principle-laziness-protocol.mp4) · [principle-laziness-protocol-poster.jpg](../../../public/videos/principle-laziness-protocol-poster.jpg)
- **Duração medida:** `44.80 s` (123 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-laziness-protocol · Menos código, zero camada`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-laziness-protocol prefere corrigir uma linha ou centralizar um valor em vez de inventar abstrações novas.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um erro de contagem (`off-by-one`) no laço de retry leva alguém a propor um framework com wrapper de estratégia, arquivos de config e testes extras; ou um timeout de `30s` está repetido em três arquivos.
- **Regra de ouro da skill (`skills.js`):** preferir deletar código e fazer a menor mudança que resolve em vez de criar novas abstrações ou camadas para manter (usada por `poteto-mode` e `figure-it-out`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Um erro de apenas um número apareceu no laço de tentativa do sistema.
2. E qual foi a primeira ideia? Criar uma classe de estratégia, uma fábrica e três arquivos novos!
3. No fim, o bug de uma linha vira um mini sistema inteiro para manter pelo resto da vida.
4. O princípio laziness protocol defende a preguiça inteligente no código.
5. Antes de inventar qualquer camada nova, pergunte qual é a menor mudança que resolve de verdade.
6. No bug de contagem, você corrige exatamente aquela única linha e roda o teste.
7. No tempo limite repetido em três lugares, só puxa para uma constante única e apaga as cópias.
8. Menos código novo significa menos peso para carregar amanhã.
9. A melhor abstração é a que você não criou.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,0s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"ERRO DE +1 NO LAÇO"` · `"Só um índice fora do lugar"`) | `BUG DE 1 LINHA` · `PRECISA DE UM FRAMEWORK?` | Pluck atento |
| 4,0–16,1s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `CAIXAS GIGANTES` (`leftScreen`) e `CÓDIGO REPETIDO` (`rightScreen`); no frame `215`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `SOBRE-ENGENHARIA` → `PESO PARA SEMPRE! ✖` (`VIROU UM MONSTRO! ✖` / `DÍVIDA ETERNA! ✖`) | Whoosh + batida grave + buzzer |
| 16,1–41,5s | Virada `/principle-laziness-protocol` | 4–8 | Em Praça dos Princípios (`/principle-laziness-protocol`), `mainScreen` + `statusScreen` percorrem `LAZINESS PROTOCOL`, `1. MENOR MUDANÇA REAL`, `2. CORRIGE 1 LINHA SÓ` e `3. UMA CONSTANTE ÚNICA`; no frame `1123` (`step6`) muda para esmeralda `DIFF MÍNIMO, VITÓRIA ✓` | `LAZINESS PROTOCOL` · `1. MENOR MUDANÇA REAL` · `2. CORRIGE 1 LINHA SÓ` · `3. UMA CONSTANTE ÚNICA` → `DIFF MÍNIMO, VITÓRIA ✓` | Whoosh + stamps + key clicks |
| 41,5–44.80s | Payoff | 9 | No frame `1244` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `LEVE DE MANTER ✓` | `DIFF MÍNIMO, VITÓRIA ✓` · `LEVE DE MANTER ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-laziness-protocol` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`CAIXAS GIGANTES`) e `rightScreen` (`CÓDIGO REPETIDO`) legíveis antes e depois do impacto (`frame 215`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `DIFF MÍNIMO, VITÓRIA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
