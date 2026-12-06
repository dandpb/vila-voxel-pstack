# statechart — Enxergue o bug antes que ele aconteça

- **Skill:** `statechart`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (121 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Bloco denso de símbolos matemáticos gira sobre a mesa enquanto um dev voxel coça a cabeça assustado | `SÓ TEXTO BRUTO?` | Zumbido pesado |
| 5–10s | Problema | 2 | Pergaminho infinito de log cinza cai sem parar escondendo um ícone vermelho de `2X COBRANÇA` | `BUG ESCONDIDO` | Papel desenrolando |
| 10–32s | Virada `/statechart` | 3–8 | Placa `/statechart` suga o texto bruto e projeta 2 cartões limpos em Mermaid: primeiro `PEDIDO` → `PAGO` → `2X PAGO!` em caminho curto vermelho; depois árvore verde de lemas Lean 4 com 1 nó amarelo aberto; rodapé mostra `Node 22 + Java + Lean 4` | `1. LINGUAGEM REAL` · `2. CAMINHO DO BUG` · `3. ÁRVORE DE PROVA` | Sopro mágico + nós conectando |
| 32–39s | Payoff | 9 | Diagrama Mermaid brilhante se encaixa no relatório `report.md` com rota do bug destacada em neon | `MAPA CLARO` | Acorde cristalino |

## Look-Check obrigatório antes do render total
- [ ] Nós do diagrama Mermaid (`PEDIDO`, `PAGO`, `2X PAGO`) com no máximo 2 palavras e fonte grande o bastante para ler no totem da sala.
- [ ] Árvore de lemas Lean 4 centralizada em no máximo 3 níveis verticais para não vazar nas bordas de `1080×1920`.
- [ ] Nota de dependências (`Node 22 + Java + Lean 4`) ancorada no rodapé seguro sem encostar nos nós do diagrama.
