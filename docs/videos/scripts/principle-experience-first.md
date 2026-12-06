# principle-experience-first — Quem usa manda mais que o banco

- **Skill:** `principle-experience-first`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~34–40 s (117 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Tela abarrotada de 8 caixas de filtro piscando enquanto cursor procura o pedido de hoje | `8 FILTROS PARA QUÊ?` | Cliques perdidos |
| 4–14s | Problema | 2–3 | Ao fundo em `Z`, pessoa atendente suspira clicando 3 vezes; na frente, balão vermelho explode `ERRO: INVÁLIDO` deixando outro dev confuso | `3 CLIQUES` · `ERRO MUDO` | Erro seco |
| 14–29s | Virada `/principle-experience-first` | 4–7 | Placa `/principle-experience-first` ilumina a trilha do usuário com um laser verde, varre os 7 filtros sobrando para fora e deixa um botão limpo `HOJE`; o balão de erro muda para `PORT: USE NÚMERO` | `1. MEDE A TRILHA` · `2. CORTA EXCESSO` · `3. ERRO QUE GUIA` | Varredura suave + pop |
| 29–36s | Payoff | 8–9 | Atendente acha o pedido em 1 clique só e sorri ao lado da tela minimalista e respirando | `1 CLIQUE, ZERO DÚVIDA` | Sino verde |

## Look-Check obrigatório antes do render total
- [ ] Os 8 filtros iniciais cabem organizados em grade compacta 2×4 sem encostar nas bordas laterais de `1080×1920`.
- [ ] O atendente em profundidade `Z` não fica tapado pelo balão `PORT: USE NÚMERO`.
- [ ] Texto `ERRO QUE GUIA` legível com alto contraste até na miniatura do totem.
