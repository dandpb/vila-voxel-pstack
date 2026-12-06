# principle-minimize-reader-load — Menos saltos para quem lê

- **Skill:** `principle-minimize-reader-load`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–40 s (120 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-minimize-reader-load · Leitura direta no código`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-minimize-reader-load corta wrappers intermediários e estado global escondido para acelerar a leitura.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** `billing.ts` chama `formatInvoice()`, que tem um único chamador e só repassa o dado para `fmt()` em `utils.ts`; ou `cache.ts` guarda um `Map` global no módulo e obriga todo chamador a lembrar de invalidar.
- **Regra de ouro da skill (`skills.js`):** cortar camadas intermediárias inúteis e estado escondido para que quem lê o código encontre a resposta rápido, em um lugar só (usada por `poteto-mode`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Você só queria descobrir como o sistema formata uma fatura.
2. Abre o arquivo de cobrança, pula para uma função intermediária e cai num utilitário escondido lá na frente.
3. No meio do caminho ainda descobre um cache global que todo mundo precisa lembrar de limpar!
4. É tanto salto de aba que quem lê perde minutos para responder uma pergunta simples.
5. O princípio minimize reader load corta essas voltas para aliviar a cabeça de quem lê.
6. Se uma função só repassa para outra e tem um único dono, você chama direto e apaga o atalho inútil.
7. E o estado escondido vai morar com quem realmente usa, morrendo junto com ele.
8. Menos camadas, menos memória ocupada na leitura.
9. Código claro responde de primeira.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Lupa entra na placa `FATURA` esperando resposta rápida | `CADÊ A REGRA?` | Pop leve |
| 4–14s | Problema | 2–4 | Personagem dev pula de trampolim em trampolim (`BILLING` -> `FORMAT_INVOICE` -> `UTILS.FMT`) desviando de um balde vazando `CACHE GLOBAL` | `3 SALTOS` · `ESTADO ESCONDIDO` | Molas + alarme |
| 14–29s | Virada `/principle-minimize-reader-load` | 5–7 | Placa `/principle-minimize-reader-load` usa uma tesoura 3D para cortar o trampolim do meio (`FORMAT_INVOICE` some) ligando `BILLING` direto a `FMT()`; o balde global vira uma caixinha local dentro do dono e some a plaquinha `INVALIDAR` | `1. CORTA REPASSE` · `2. ESTADO LOCAL` · `3. 1 LUGAR SÓ` | Tesoura + encaixe seco |
| 29–36s | Payoff | 8–9 | Lupa vai em linha reta de `BILLING` até o valor final num único plano limpo e verde | `RESPOSTA DIRETA` | Sino limpo |

## Look-Check obrigatório antes do render total
- [ ] Os 3 trampolins em zigue-zague vertical cabem inteiros dentro de `1080×1920` sem cortar o personagem no salto mais alto.
- [ ] O balde `CACHE GLOBAL` fica separado da rota da lupa para não confundir ou cobrir `3 SALTOS`.
- [ ] Linha reta final `BILLING` -> `FMT()` legível com contraste alto no totem da sala.
