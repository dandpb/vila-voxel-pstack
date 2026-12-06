# why — Por que o checkout tenta 3 vezes?

- **Skill:** `why`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.8/10 · 2 rodadas)` (`43.00 s` · `4.33 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [why.mp4](../../../public/videos/why.mp4) · [why-poster.jpg](../../../public/videos/why-poster.jpg)
- **Duração medida:** `43.00 s` (113 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `why · História real em commits e PRs`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /why rastreia commits e PRs para explicar por que uma regra existe e separar fato registrado de inferência.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o checkout tem 3 tentativas de cartão (ou um cache de 60 segundos) e ninguém sabe se é bug antigo ou regra intencional de negócio; apagar no escuro traz risco real.
- **Regra de ouro da skill (`skills.js`):** investigar commits e discussões de PRs que criaram ou mudaram a regra, citar o que o autor registrou na época, separar explicitamente fato de inferência e apontar o que o histórico não responde.

## Texto falado (`script.txt` — 1 frase por linha)
1. Por que esse checkout tenta o cartão três vezes? Será que é bug?
2. Ler só o código atual mostra como ele roda, nunca por que nasceu.
3. Apagar uma regra estranha no escuro pode derrubar uma decisão importante de negócio.
4. A skill why investiga o histórico do git antes de você mudar qualquer linha.
5. Primeiro, encontra o commit original e as discussões ligadas àquele pull request.
6. Depois, cita o que o autor registrou na época, sem inventar motivo.
7. Se o registro for curto, ela separa fato comprovado de simples palpite.
8. Assim você descobre que o retry protege o cliente, não é defeito esquecido.
9. Antes de apagar um código estranho, descubra por que ele existe!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,7s | Gancho | 1 | Monitor na praça exibe `CHECKOUT · RETRY x3` (`BUG OU REGRA?` · `for (let t = 0; t < 3; t++)` · `POR QUE EXISTE?`) | `CHECKOUT · RETRY x3` · `BUG OU REGRA?` · `POR QUE EXISTE?` | Pluck inquisitivo |
| 4,7–13,8s | Problema | 2–3 | No escritório, `CÓDIGO ATUAL` (`Mostra COMO roda`) e `APAGAR NO ESCURO` escalam no frame 325 para alarme vermelho `APAGOU REGRA DE NEGÓCIO!` / `QUEBROU VENDA! ✖` (`CLIENTE SEM RETRY ✖`, `COMPRA PERDIDA ✖`, `ROLLBACK! ✖`) | `CÓDIGO NÃO CONTA HISTÓRIA` → `APAGOU REGRA DE NEGÓCIO!` · `QUEBROU VENDA! ✖` | Whoosh + batida grave + buzzer |
| 13,8–33,5s | Virada `/why` | 4–7 | Na Casa de Explicação (`/why · HISTÓRIA DO GIT`), `SKILL WHY` busca `1. COMMIT + PULL REQUEST` (`$ git log -S "retry < 3"` · `Commit 9a4f · PR #142`), destaca `2. CITA O AUTOR ORIGINAL` e separa `3. FATO VS INFERÊNCIA` (`✓ FATO NO PR` vs `? PALPITE`) com totem `GIT LOG` → `FATO VS / PALPITE` | `SKILL WHY` · `1. COMMIT + PULL REQUEST` · `2. CITA O AUTOR ORIGINAL` · `3. FATO VS INFERÊNCIA` | Whoosh + key clicks + stamps |
| 33,5–43,0s | Payoff | 8–9 | No frame 1006 vira verde `PROTEGE O CLIENTE ✓` (`HISTÓRIA ANTES DO CORTE!`) + totem `REGRA ✓ / PROTEGIDO`; no frame 1151 luz dourada e selo `PRONTO ✓` sobre o totem | `PROTEGE O CLIENTE ✓` · `HISTÓRIA ANTES DO CORTE!` · `REGRA ✓ / PRONTO ✓` | Stamp + chimes cristalinos |

## Look-Check obrigatório antes do render total
- [x] Painéis de `COMMIT + PR #142` e `FATO VS INFERÊNCIA` alinhados sem cortar texto nem badges laterais em `1080×1920`.
- [x] Separação visual clara entre `✓ FATO NO PR` e `? PALPITE` e totem `FATO VS / PALPITE / SEPARADO` sem sobreposição de personagens.
- [x] Gancho `CHECKOUT · RETRY x3` / `BUG OU REGRA?` e card esmeralda `PROTEGE O CLIENTE ✓` nítidos em `720×1280` e no totem da sala `why`.
