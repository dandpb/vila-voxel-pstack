# typescript-best-practices — O switch e o JSON que quebram em silêncio

- **Skill:** `typescript-best-practices`
- **Bairro:** Oficina de Código e Texto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.7/10 · 1 rodada)` (`41.97 s` · `4.13 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [typescript-best-practices.mp4](../../../public/videos/typescript-best-practices.mp4) · [typescript-best-practices-poster.jpg](../../../public/videos/typescript-best-practices-poster.jpg)
- **Duração medida:** `41.97 s` (113 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,2s | Gancho | 1 | Monitor na praça exibe `SUMIU NO DEFAULT!` (`NOVO ESTADO DE UPLOAD` · `Switch engoliu em silêncio` · `E O JSON QUEBRADO?`) | `SUMIU NO DEFAULT!` · `NOVO ESTADO DE UPLOAD` | Pluck atento |
| 5,2–10,7s | Problema | 2 | No escritório, `DEFAULT SILENCIOSO` e `RES.JSON() AS ORDER` escalam no frame 230 para `EXPLODIU EM PRODUÇÃO! ✖` / `INVADIU PRODUÇÃO! ✖` | `SEM TRAVA NO COMPILADOR` → `EXPLODIU EM PRODUÇÃO! ✖` | Whoosh + batida grave + buzzer |
| 10,7–38,0s | Virada `/typescript-best-practices` | 3–7 | Na Oficina (`/typescript-best-practices`), exibe `SKILL TYPESCRIPT`, `1. UNIÃO + NEVER`, `2. UNKNOWN NA PORTA` (personagem digita no teclado), `3. PARSER COM SCHEMA` (`OrderSchema.parse`) e vira esmeralda `TRAVADO NO TIPO ✓` no frame 975 | `SKILL TYPESCRIPT` · `1. UNIÃO + NEVER` · `2. UNKNOWN NA PORTA` · `3. PARSER COM SCHEMA` · `TRAVADO NO TIPO ✓` | Whoosh + key clicks + chimes |
| 38,0–42,0s | Payoff | 8 | No frame 1141 luz dourada + `ZERO CRASH EM PRODUÇÃO ✓` + totem `COMPILA / SEGURO ✓` e selo `PRONTO ✓` | `TRAVADO NO TIPO ✓` · `ZERO CRASH EM PRODUÇÃO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Blocos de código curtos (`type State = ...`, `unknown`, `OrderSchema.parse`) centralizados com folga lateral sem cortar caracteres em `1080×1920`.
- [x] Impacto vermelho do Ato 2 e painéis roxos posicionados sem sobrepor personagens nem bordas.
- [x] Selo final `TRAVADO NO TIPO ✓` / `PRONTO ✓` nítido em `720×1280` e no totem da sala `typescript-best-practices`.
