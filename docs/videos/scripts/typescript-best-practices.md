# typescript-best-practices — O switch e o JSON que quebram em silêncio

- **Skill:** `typescript-best-practices`
- **Bairro:** Oficina de Código e Texto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~34–38 s (113 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `typescript-best-practices · Erro no tipo, não em produção`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /typescript-best-practices troca default silencioso por never exaustivo e substitui casting as Order por parse de schema.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um `switch` de estado do upload tem 4 casos e um `default` silencioso que esconde um 5º estado novo; e em `api/orders.ts`, `res.json() as Order` aceita qualquer payload torto até explodir no meio do fluxo.
- **Regra de ouro da skill (`skills.js`):** modelar estados como uniões discriminadas (`kind`), travar exaustividade com `never` no `switch` e validar entradas externas como `unknown` na fronteira usando schema antes de confiar no tipo.

## Texto falado (`script.txt` — 1 frase por linha)
1. Um novo estado de upload entrou no sistema, e o switch antigo engoliu o erro em silêncio.
2. E na rota de pedidos, um casting direto deixou um JSON quebrado invadir a produção.
3. A skill typescript best practices guia qualquer leitura ou edição de código TypeScript.
4. Primeiro, ela troca estados soltos por uniões discriminadas com campo identificador bem definido.
5. No fim do switch, usa o tipo never para o compilador travar qualquer caso que faltar.
6. Depois, arranca o casting cego da resposta JSON e trata a entrada como unknown.
7. Um parser com schema valida os dados logo na porta, devolvendo erro claro e tipo seguro.
8. Erro pego no compilador não derruba cliente em produção.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Bloco roxo `ESTADO 5` cai no funil de um `switch` e some num alçapão escrito `default` | `SUMIU NO DEFAULT` | Queda no alçapão |
| 4–12s | Problema | 2 | Pacote quebrado passa pela catraca aberta com crachá falso `as Order` e acende sirene de produção | `AS ORDER CEGO` | Sirene curta + erro |
| 12–30s | Virada `/typescript-best-practices` | 3–7 | Escudo azul `/typescript-best-practices` fecha o alçapão com placa `never` (compilador aponta linha vermelha na hora) e troca o crachá da porta por scanner `unknown` + `parseOrder()` | `1. UNIÃO + NEVER` · `2. UNKNOWN NA PORTA` · `3. SCHEMA VALIDA` | Trava metálica + bip de scanner |
| 30–37s | Payoff | 8 | Código compila verde apenas após tratar o 5º estado; pacote inválido para na porta com erro claro | `TRAVA NO COMPILADOR` | Ding cristalino |

## Look-Check obrigatório antes do render total
- [ ] Blocos de código curtos (`kind`, `never`, `unknown`) centralizados com folga lateral sem cortar caracteres em `1080×1920`.
- [ ] Sirene de produção e pacote quebrado no Ato 2 posicionados abaixo do título `AS ORDER CEGO`.
- [ ] Selo final `TRAVA NO COMPILADOR` legível mesmo no tamanho reduzido do totem da sala `typescript-best-practices`.
