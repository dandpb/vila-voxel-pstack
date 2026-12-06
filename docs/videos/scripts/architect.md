# architect — A torre de if/else no checkout

- **Skill:** `architect`
- **Bairro:** Ponte do Paralelismo
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (112 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `architect · Desenha antes de codar`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /architect compara duas formas de módulo antes da implementação para evitar if/else espalhado no checkout.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o time quer retry de pagamento no `checkout.ts`, mas o arquivo já tem três condicionais para isso e cada mudança vira remendo.
- **Regra de ouro da skill (`skills.js`):** mapear os sistemas tocados, desenhar tipos e **duas formas alternativas** de módulo antes de escrever código e escolher a arquitetura em que cada estado tem um único dono.

## Texto falado (`script.txt` — 1 frase por linha)
1. Só falta colocar um retry no pagamento. Parece simples, né?
2. Mas o checkout já tem três if e else espalhados tentando fazer a mesma coisa!
3. Se o dev sair codando direto, vai empilhar mais um remendo em cima da torre torta.
4. A skill architect freia o teclado e desenha o mapa antes.
5. Primeiro, ela lista quem conversa na história: checkout, gateway de cartão e fila de retry.
6. Depois, compara duas formas no papel: uma função retry única contra um wrapper por operação.
7. Escolhe o desenho em que cada estado tem um dono só.
8. Só aí o código entra, limpo e sem condicional duplicada.
9. Desenhou a forma certa? A próxima mudança encaixa de primeira!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Card azul limpo `+ RETRY` paira acima de uma mesa tranquila | `SÓ UM RETRY?` | Pop leve |
| 4–13s | Problema | 2–3 | Câmera abre mostrando `checkout.ts` como uma pilha bamba de blocos `if/else` balançando; bloco novo faz a torre tremer | `3 IF/ELSE BRIGANDO` | Madeira rangendo + alerta |
| 13–30s | Virada `/architect` | 4–7 | Placa `/architect` congela o código e abre prancheta com 3 nós ligados (`checkout` → `gateway` → `fila`); divide tela em Opção A (`retry(fn)`) vs Opção B (`Wrapper`) e destaca a escolhida (`1 DONO POR ESTADO`) | `1. MAPEIA SISTEMAS` · `2. 2 FORMAS` · `3. 1 DONO SÓ` | Carimbo técnico + snap |
| 30–37s | Payoff | 8–9 | Blocos bambeantes viram 1 módulo laranja sólido e alinhado onde o próximo recurso encaixa com clique limpo | `FORMA CERTA PRIMEIRO` | Encaixe magnético verde |

## Look-Check obrigatório antes do render total
- [ ] A torre bamba de `if/else` deve caber inteira verticalmente no enquadramento sem cortar topo nem base.
- [ ] Diagrama comparativo `Opção A` vs `Opção B` disposto verticalmente ou em 2 blocos compactos com margem lateral segura em `1080×1920`.
- [ ] Nomes nos nós (`checkout`, `gateway`, `fila`) grandes e legíveis mesmo no totem da sala `architect`.
