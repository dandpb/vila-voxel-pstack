# principle-explain-the-number — O speedup de 4x que era cache

- **Skill:** `principle-explain-the-number`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (117 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-explain-the-number · Explica o porquê do número`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-explain-the-number obriga a descartar falsos ganhos (erro, cache, atalho) e apontar dispersão e limitador antes de concluir um benchmark.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o agente comemora que uma busca ficou 4x mais rápida, mas parte das requisições caiu em erro, bateu em cache ou nem passou pelo caminho novo.
- **Regra de ouro da skill (`skills.js`):** antes de medir ou reportar, definir qual resultado muda a decisão, listar e descartar o que mais o número pode medir, e reportar execuções, dispersão e o fator limitador real.

## Texto falado (`script.txt` — 1 frase por linha)
1. Otimizei a busca! Ficou quatro vezes mais rápida neste gráfico aqui!
2. Aí alguém abre o log e descobre que metade das chamadas deu erro ou bateu em cache.
3. Medir rápido sem entender o que causou o número faz você celebrar bug disfarçado.
4. O princípio explain the number exige explicação antes da conclusão.
5. Primeiro, defina antes de medir qual resultado muda a decisão e o que é só ruído.
6. Liste tudo que o número pode estar medindo, como cache, falha ou atalho.
7. Descarte cada hipótese com evidência e rode repetições para ver a dispersão real.
8. Ao reportar, mostre contagem de execuções, variação e qual recurso limita a velocidade.
9. Sem explicar o porquê, um número bonito não vale nada!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Troféu gigante `4x MAIS RÁPIDO!` sobe com confete sobre um gráfico verde inclinado | `4x MAIS RÁPIDO?` | Fanfarra curta |
| 4–13s | Problema | 2–3 | Lupa vira o gráfico ao contrário e revela selos escondidos: `50% ERRO 500` e `CACHE QUENTE`; o troféu murcha | `ERA BUG E CACHE` | Balão esvaziando |
| 13–30s | Virada `/principle-explain-the-number` | 4–8 | Placa `/principle-explain-the-number` abre checklist em 3 passos: define critério antes, risca `CACHE` e `ERRO` com testes reais, e exibe placa completa `N=30 · ±4% · LIMITE: IO` | `1. CRITÉRIO ANTES` · `2. DESCARTA RUÍDO` · `3. MOSTRA LIMITADOR` | Check triple + teclado |
| 30–36s | Payoff | 9 | Gráfico volta sério e sólido com as 3 etiquetas (`N=30`, `DISPERSÃO`, `GARGALO REAL`) travadas na base | `NÚMERO COM PROVA` | Carimbo firme verde |

## Look-Check obrigatório antes do render total
- [ ] Gráfico e lupa centralizados com folga horizontal em `1080×1920` para não cortar os eixos.
- [ ] Confetes do Ato 1 posicionados fora da faixa do título `4x MAIS RÁPIDO?`.
- [ ] Etiquetas finais (`N=30`, `±4%`, `LIMITE: IO`) grandes e legíveis no totem da sala.
