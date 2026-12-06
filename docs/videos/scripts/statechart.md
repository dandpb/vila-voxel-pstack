# statechart — Enxergue o bug antes que ele aconteça

- **Skill:** `statechart`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.5/10 · 1 rodada)` (`44.17 s` · `4.06 MB` · `-14.6 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [statechart.mp4](../../../public/videos/statechart.mp4) · [statechart-poster.jpg](../../../public/videos/statechart-poster.jpg)
- **Duração medida:** `44.17 s` (121 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `statechart · Mapa visual de provas e modelos`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) traduzindo TLA+ e Lean 4 em fluxogramas Mermaid legíveis para achar o caminho exato onde o sistema quebra.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** você tem uma especificação TLA+ do pagamento (ou uma prova em Lean 4 que não fecha) e olhar texto matemático bruto ou log gigante esconde exatamente qual sequência de passos leva à cobrança duplicada.
- **Regra de ouro da skill (`skills.js`):** executar o verificador TLA+ ou Lean 4 numa pasta de saída limpa, mapear estados com `state()` e `step()` na linguagem do negócio, e gerar diagramas Mermaid (`chart.mmd`, `lemmas.mmd`, `proof.mmd`) mais um `report.md` apontando o caminho mais curto até o erro ou os lemas em aberto.
- **Limitação a respeitar (`parcial`):** exige Node 22+, mise, Java para o TLC, Lean 4 v4.34.1 e o pacote npm `pele`, nenhum deles incluído nativamente no MiniMax Code.

## Texto falado (`script.txt` — 1 frase por linha)
1. Ler TLA mais ou Lean quatro sem desenho faz qualquer dev fechar a aba na hora.
2. Você sabe que existe cobrança duplicada ali, mas o log só mostra texto difícil.
3. A skill statechart transforma especificações e provas formais em diagramas fáceis de ler.
4. Em modelos de estado, traduz cada passo na sua linguagem, como pedido e pago.
5. Em segundos, desenha um fluxograma Mermaid com o caminho mais curto onde a regra quebra.
6. Já em arquivos Lean quatro, gera o mapa dos lemas e mostra onde a prova travou.
7. Tudo sai num relatório claro indicando exatamente o que precisa de ajuste.
8. Só lembre que rodar exige Node vinte e dois, Java, mise e Lean instalados.
9. Matemática pesada vira mapa claro na tela.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,7s | Gancho | 1 | Monitor na praça exibe `SÓ TEXTO BRUTO?` (`TLA+ E LEAN 4 SEM DESENHO` · `Log enorme esconde a falha` · `COMO ACHAR A COBRANÇA 2X?`) | `SÓ TEXTO BRUTO?` · `TLA+ E LEAN 4 SEM DESENHO` | Pluck atento |
| 4,7–10,1s | Problema | 2 | No escritório, `LOG INFINITO` e `PROVA TRAVADA` viram alarme vermelho no frame 214 (`BUG ESCONDIDO! ✖` / `TRAVA REVISÃO! ✖`) | `ESPECIFICAÇÃO SEM MAPA` → `DEV FECHA A ABA! ✖` | Whoosh + batida grave + buzzer |
| 10,1–40,6s | Virada `/statechart` | 3–8 | No Laboratório (`/statechart`), exibe `SKILL STATECHART`, `1. FLUXOGRAMA MERMAID` (`PEDIDO -> PAGO -> 2X PAGO!`), `2. MAPA DE LEMAS LEAN 4`, `3. RELATÓRIO REPORT.MD` e em `35,6s` o card âmbar `PARCIAL: DEPENDÊNCIAS` (`Node 22 + Java + mise + Lean 4`) | `1. FLUXOGRAMA MERMAID` · `2. MAPA DE LEMAS LEAN 4` · `3. RELATÓRIO REPORT.MD` · `PARCIAL: DEPENDÊNCIAS` | Whoosh + stamps + key clicks |
| 40,6–44,2s | Payoff | 9 | No frame 1218 vira esmeralda `MAPA CLARO NA TELA ✓` com luz dourada e selo `PRONTO ✓` | `MAPA CLARO NA TELA ✓` · `MATEMÁTICA VISÍVEL ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Fluxo curto `PEDIDO -> PAGO -> 2X PAGO!` centralizado com margem folgada dentro do monitor em `1080×1920`.
- [x] Cards `2. MAPA DE LEMAS LEAN 4`, `3. RELATÓRIO REPORT.MD` e `PARCIAL: DEPENDÊNCIAS` sem corte lateral nem colisão com o totem.
- [x] Selo final `MAPA CLARO NA TELA ✓` e totem `MERMAID` → `LEAN 4` → `PARCIAL` → `PRONTO ✓` nítidos.
