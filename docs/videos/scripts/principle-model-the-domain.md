# principle-model-the-domain — Um estado só, sem quatro booleanos

- **Skill:** `principle-model-the-domain`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~34–40 s (116 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-model-the-domain · Dados no lugar de if/else`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-model-the-domain troca booleanos soltos e condicionais espalhadas por uma única estrutura de dados.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um pedido carrega quatro booleanos (`pago`, `cancelado`, `enviado`, `reembolsado`), permitindo combinações impossíveis e espalhando `if/else` por toda função; ou rotas repetidas em `if/else` entre `api/routes.ts` e `api/admin.ts`.
- **Regra de ouro da skill (`skills.js`):** colocar o domínio em uma estrutura de dados (união discriminada ou registro nomeado) em vez de espalhar condicionais pelos arquivos (usada por `poteto-mode`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Olha esse pedido que está pago, cancelado e enviado ao mesmo tempo!
2. Isso acontece quando o sistema usa quatro chaves soltas de sim ou não para o mesmo status.
3. Aí cada arquivo precisa conferir todas as combinações e sempre escapa um caso absurdo.
4. O princípio model the domain resolve isso mudando onde a regra mora.
5. Em vez de espalhar condicionais pelos arquivos, você coloca o domínio dentro da própria estrutura de dados.
6. Os quatro booleanos viram um campo de tipo único, com apenas um estado válido por vez.
7. E rotas duplicadas viram um catálogo nomeado em um lugar só.
8. As checagens repetidas somem do código na hora.
9. Modelou bem os dados? O bug impossível nem nasce.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Caixa de pedido pisca com três selos acesos juntos: `PAGO`, `CANCELADO`, `ENVIADO` | `PAGO E CANCELADO?` | Alerta cômico |
| 4–14s | Problema | 2–3 | Quatro interruptores soltos (`pago`, `cancelado`, `enviado`, `reembolsado`) disparam fios emaranhados para três arquivos cheios de `if/else` | `4 BOOLEANOS SOLTOS` | Estalo elétrico |
| 14–29s | Virada `/principle-model-the-domain` | 4–8 | Placa `/principle-model-the-domain` funde os 4 interruptores em um único seletor rotativo `kind` com 4 posições exclusivas; ao fundo, tabela única de rotas substitui ramos duplicados e os `if/else` evaporam | `1. TIPO ÚNICO` · `2. SÓ 1 ESTADO` · `3. ZERO IF EXTRA` | Clique mecânico limpo |
| 29–36s | Payoff | 9 | Seletor trava em um estado por vez, caixa fica verde e código restante cabe em poucas linhas limpas | `DADO CERTO, ZERO CAOS` | Acorde positivo |

## Look-Check obrigatório antes do render total
- [ ] Os 3 selos simultâneos (`PAGO`, `CANCELADO`, `ENVIADO`) na caixa de pedido não sobrepõem o título `PAGO E CANCELADO?`.
- [ ] Os quatro interruptores verticais e os fios têm folga lateral de pelo menos 10% em `1080×1920`.
- [ ] O seletor rotativo `kind` tem rótulos grandes e legíveis mesmo na miniatura do totem 3D.
