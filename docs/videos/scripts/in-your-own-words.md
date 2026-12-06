# in-your-own-words — Confirma o alvo antes de disparar

- **Skill:** `in-your-own-words`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`39.37 s` · `3.91 MB` · `-14.7 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [in-your-own-words.mp4](../../../public/videos/in-your-own-words.mp4) · [in-your-own-words-poster.jpg](../../../public/videos/in-your-own-words-poster.jpg)
- **Duração medida:** `39.37 s` (107 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `in-your-own-words · Alinha o objetivo antes de codar`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /in-your-own-words devolve o objetivo real do usuário nas palavras dele para evitar retrabalho em pedidos ambíguos.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o dev pede "arruma o bug do login", mas existem duas issues de login abertas; ou pede "bota um cache no preço", quando a dor real é só latência de resposta e não necessariamente cache.
- **Regra de ouro da skill (`skills.js`):** reescrever o objetivo usando as palavras do pedido e o contexto da conversa, separar o pedido literal da meta real por trás dele, apontar qual usuário/linha quebra e só pedir confirmação quando houver ambiguidade de verdade.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você pede para arrumar o bug do login, mas há duas falhas diferentes abertas no projeto.
2. Se o agente sair codando no chute, pode resolver o problema errado e perder tempo.
3. A skill in your own words faz o agente repetir o objetivo antes de codar.
4. Ela usa as suas próprias palavras e o contexto do chat para confirmar o que entendeu.
5. Também separa o pedido literal, como colocar cache, da meta real, que é resposta rápida.
6. Aí aponta quem é afetado e exatamente onde quebra.
7. Só pergunta de volta se realmente sobrar dúvida entre dois caminhos.
8. Confirmou o alvo rápido? Agora sim vale codar sem retrabalho.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,2s | Gancho | 1 | Monitor na praça exibe `QUAL DOS DOIS?` (`"ARRUMA O BUG DO LOGIN"` · `2 issues diferentes abertas` · `QUAL PORTA ELE VAI ABRIR?`) | `QUAL DOS DOIS?` · `"ARRUMA O BUG DO LOGIN"` | Pluck atento |
| 5,2–10,3s | Problema | 2 | No escritório, `CODANDO NO ESCURO` e `PEDIDO AMBÍGUO` viram alarme vermelho no frame 224 (`PERDEU O SPRINT! ✖` / `ALVO ERRADO! ✖`) | `SAIR CODANDO NO CHUTE` → `PROBLEMA ERRADO! ✖` | Whoosh + batida grave + buzzer |
| 10,3–29,5s | Virada `/in-your-own-words` | 3–6 | Na Casa de Explicação (`/in-your-own-words`), exibe `IN-YOUR-OWN-WORDS`, `1. ESPELHO DO PEDIDO`, `2. LITERAL VS META REAL` (`Meta: tempo de resposta rápido`) e `3. QUEM QUEBRA E DÚVIDA` | `1. ESPELHO DO PEDIDO` · `2. LITERAL VS META REAL` · `3. QUEM QUEBRA E DÚVIDA` | Whoosh + stamps + key clicks |
| 29,5–39,4s | Payoff | 7–8 | No frame 884 vira esmeralda `ALVO CONFIRMADO ✓`; no frame 1018 luz dourada e selo `PRONTO ✓` | `ALVO CONFIRMADO ✓` · `PRECISÃO TOTAL ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Telas `CODANDO NO ESCURO` e `PEDIDO AMBÍGUO` alinhadas sem corte lateral em `1080×1920`.
- [x] Comparação `LITERAL VS META REAL` legível com contraste alto sobre o fundo escuro.
- [x] Painel final `ALVO CONFIRMADO ✓` e totem `PRONTO ✓` legíveis na miniatura da sala.
