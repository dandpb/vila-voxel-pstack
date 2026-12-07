# architect — A torre de if/else no checkout

- **Skill:** `architect`
- **Bairro:** Ponte do Paralelismo
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado` (`43.70 s` · `4.85 MB` · `-14.6 LUFS` · `yuv420p`)
- **Artefatos gerados:** [architect.mp4](../../../public/videos/architect.mp4) · [architect-poster.jpg](../../../public/videos/architect-poster.jpg)
- **Duração alvo:** ~43.7 s (108 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `architect · Desenha antes de codar`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /architect compara duas formas de módulo antes da implementação para evitar condicionais espalhadas no checkout.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o time quer retry de pagamento no `checkout.ts`, mas o arquivo já tem três condicionais para isso e cada mudança vira remendo.
- **Regra de ouro da skill (`skills.js`):** mapear os sistemas tocados, desenhar tipos e **duas formas alternativas** de módulo antes de escrever código e escolher a arquitetura em que cada estado tem um único dono.

## Texto falado (`script.txt` — 1 frase por linha)
1. Só falta colocar uma retentativa no pagamento. Parece simples, né?
2. Mas o checkout já tem três condicionais espalhadas tentando fazer a mesma coisa!
3. Se a pessoa sair codando direto, vai empilhar mais um remendo em cima da torre torta.
4. A skill architect freia o teclado e desenha o mapa antes.
5. Primeiro, ela lista quem conversa na história: checkout, cartão e fila de retentativa.
6. Depois, compara duas formas no papel: uma função única contra um bloco por operação.
7. Escolhe o desenho em que cada estado tem um dono só.
8. Só aí o código entra, limpo e sem condicional duplicada.
9. Desenhou a forma certa? A próxima mudança encaixa de primeira!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Card azul limpo `SÓ UM RETRY?` / `+ RETRY` paira acima de uma mesa tranquila | `SÓ UM RETRY?` · `+ RETRY` | Pop leve |
| 5–16s | Problema | 2–3 | Torre bamba sobre `checkout.ts` balança com 3 blocos inclinados (`IF 1`, `ELSE`, `IF 3`) e 4º bloco `+ REMENDO?!` cai em cima | `TORRE DE CONDICIONAIS` | Impacto + alarme |
| 16–35s | Virada `/architect` | 4–7 | Placa `/architect · DESENHO` lista nós (`CHECKOUT`, `CARTÃO`, `FILA RETRY`), compara `FORMA A` vs `FORMA B` e escolhe `3. UM DONO POR ESTADO` convertendo blocos tortos em `MÓDULO ✓` | `1. MAPA` · `2. DUAS FORMAS` · `3. UM DONO` | Carimbo técnico + snap |
| 35–44s | Clean & Payoff | 8–9 | Na fala 8, o monitor vira `CÓDIGO LIMPO ✓` com `ENCAIXA DE PRIMEIRA!`; na fala 9, o bloco dourado `+ PIX ✓` desliza e encaixa limpo no topo do `MÓDULO ✓` elevado acima dos dois devs comemorando | `CÓDIGO LIMPO ✓` · `MÓDULO ✓` · `+ PIX ✓` | Encaixe magnético verde |

## Look-Check obrigatório antes do render total
- [x] A torre bamba sobre `checkout.ts` cabe inteira verticalmente no enquadramento sem cortar topo nem base.
- [x] Diagrama comparativo `FORMA A` vs `FORMA B` disposto verticalmente com margem lateral segura em `1080×1920`.
- [x] Nomes nos nós (`CHECKOUT`, `CARTÃO`, `FILA RETRY`) grandes e legíveis mesmo no totem da sala `architect`.
