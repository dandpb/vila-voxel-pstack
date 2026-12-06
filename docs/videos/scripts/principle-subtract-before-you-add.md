# principle-subtract-before-you-add — Limpa o morto antes do novo

- **Skill:** `principle-subtract-before-you-add`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–40 s (122 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-subtract-before-you-add · Apaga antes de somar`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-subtract-before-you-add remove código morto e redundâncias antes de adicionar qualquer recurso novo.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o cadastro já tem três validadores de e-mail e um campo experimental morto de apelido, e o time quer só adicionar o campo telefone em cima; ou o prompt de um agente repete a mesma instrução em três seções e num arquivo extra.
- **Regra de ouro da skill (`skills.js`):** remover código morto, campos abandonados e instruções ou validações redundantes antes de construir o recurso novo (usada por `poteto-mode`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Precisa colocar o campo telefone no cadastro, mas olha como está esse arquivo antes!
2. Já existem três validadores de e-mail diferentes e um campo de apelido que ninguém usa há meses.
3. Se você só sair somando o recurso novo em cima da bagunça, a dívida do projeto dobra.
4. O princípio subtract before you add manda faxinar primeiro, construir depois.
5. Antes de escrever a linha nova, você procura quem nunca mais é chamado e apaga sem dó.
6. Sai o validador morto, sai o campo abandonado e somem instruções repetidas.
7. Só quando a base fica enxuta é que o campo telefone entra no lugar certo.
8. O sistema ganha função nova e ainda termina menor do que começou.
9. Subtrair primeiro faz o novo nascer limpo.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Bloco brilhante `+ TELEFONE` paira pronto para pousar numa mesa lotada de papéis velhos | `+ TELEFONE AQUI?` | Pop leve |
| 4–14s | Problema | 2–3 | Mesa cheia de blocos empoeirados (`EMAIL V1`, `EMAIL V2`, `EMAIL V3`, `APELIDO MORTO`); quando `+ TELEFONE` pousa por cima, a pilha entorta e quase tomba | `LIXO ACUMULADO` | Rangido de pilha |
| 14–29s | Virada `/principle-subtract-before-you-add` | 4–7 | Placa `/principle-subtract-before-you-add` aciona ímã de limpeza: `EMAIL V2`, `EMAIL V3` e `APELIDO MORTO` são sugados para fora da mesa; sobra espaço limpo onde `+ TELEFONE` encaixa perfeitamente alinhado | `1. BUSCA USO` · `2. APAGA MORTO` · `3. SOMA NO LIMPO` | Aspirador rápido + encaixe |
| 29–36s | Payoff | 8–9 | Mesa termina com menos blocos do que no começo, tudo verde e organizado | `NOVO E MAIS LEVE` | Sino positivo |

## Look-Check obrigatório antes do render total
- [ ] Os blocos empoeirados (`EMAIL V1..V3`, `APELIDO MORTO`) e `+ TELEFONE` ficam todos dentro da área útil central de `1080×1920`.
- [ ] A animação de sucção dos blocos mortos passa lateralmente sem cruzar por cima do texto `APAGA MORTO`.
- [ ] Contraste alto entre a mesa limpa final e os blocos restantes na miniatura do totem.
