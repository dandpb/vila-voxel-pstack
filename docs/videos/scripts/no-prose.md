# no-prose — Regra solta vira lint, o resto sai do arquivo

- **Skill:** `no-prose`
- **Bairro:** Oficina de Código e Texto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.7/10 · 1 rodada)` (`43.63 s` · `4.24 MB` · `-14.6 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [no-prose.mp4](../../../public/videos/no-prose.mp4) · [no-prose-poster.jpg](../../../public/videos/no-prose-poster.jpg)
- **Duração medida:** `43.63 s` (122 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `no-prose · Troca prosa por trava`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /no-prose converte instruções repetidas de AGENTS.md em lint real e poda texto sem efeito, apontando limites de pastas do Cursor e judge cego.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o `AGENTS.md` repete dez vezes para nunca gravar direto no banco, mas os agentes continuam ignorando; além disso, sobram frases de política sem prova real de impacto.
- **Regra de ouro da skill (`skills.js`):** classificar cada instrução entre código, regra mecânica ou julgamento humano; converter o que é mecânico em lint testado até falhar; apagar a prosa redundante; testar frases restantes por comparação controlada entre texto completo e versão mínima.
- **Limitação a respeitar (`parcial`):** no MiniMax Code a poda vale para `AGENTS.md` e `CLAUDE.md`, mas não varre `.cursor/rules/**` nem `.cursor/skills/**` e não executa a ablação cega final por falta de judge de outro modelo.

## Texto falado (`script.txt` — 1 frase por linha)
1. O manual do agente já repete dez vezes para não gravar direto no banco, e ele ignora.
2. Encher o arquivo de prosa só gasta contexto sem garantir comportamento nenhum.
3. A skill no prose audita esses textos, troca regra solta por código e apaga o resto.
4. Primeiro, separa cada frase entre código, regra mecânica e julgamento humano.
5. Tudo que for mecânico vira lint que falha de verdade, e o parágrafo repetido sai do arquivo.
6. Para as políticas restantes, ela compara o texto cheio contra o mínimo numa tarefa real do projeto.
7. No MiniMax Code você enxuga arquivos como AGENTS e CLAUDE, mas sem pastas do Cursor nem juiz cego de outro modelo.
8. Menos texto ignorado e mais regra que a própria máquina garante.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,1s | Gancho | 1 | Monitor na praça exibe `10X NO MANUAL...` (`E ELE IGNOROU DE NOVO!` · `“Não grave direto no banco”` · `GASTOU CONTEXTO À TOA!`) | `10X NO MANUAL...` · `GASTOU CONTEXTO À TOA!` | Pluck alerta |
| 5,1–10,0s | Problema | 2 | No escritório, `AGENTS.MD LOTADO` e `SEM TESTE DE EFEITO` viram alarme vermelho no frame 219: `INSTRUÇÃO IGNORADA! ✖` / `MÁQUINA PASSOU BATIDO! ✖` | `PROSA SEM TRAVA REAL` → `INSTRUÇÃO IGNORADA! ✖` | Whoosh + batida grave + buzzer |
| 10,0–39,2s | Virada `/no-prose` | 3–7 | Na Oficina (`/no-prose · OFICINA`), exibe `SKILL NO-PROSE`, `1. SEPARA CADA FRASE`, `2. MECÂNICO VIRA LINT` e `3. TESTA CHEIO VS MÍNIMO` (`PARCIAL: SEM JUDGE EXTERNO`) com totem `PARCIAL / AGENTS + / CLAUDE` | `SKILL NO-PROSE` · `1. SEPARA CADA FRASE` · `2. MECÂNICO VIRA LINT` · `3. TESTA CHEIO VS MÍNIMO` | Whoosh + key clicks + stamps |
| 39,2–43,6s | Payoff | 8 | No frame 1177 vira esmeralda `MENOS PROSA ✓` (`✖ Sem .cursor/rules nem judge` · `ZERO INSTRUÇÃO INÚTIL ✓`) + selo `PRONTO ✓` | `MENOS PROSA ✓` · `ZERO INSTRUÇÃO INÚTIL ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Colunas `AGENTS.MD LOTADO` e `SEM TESTE DE EFEITO` espaçadas sem colidir no shake de alarme em `1080×1920`.
- [x] Cards `2. MECÂNICO VIRA LINT` e `3. TESTA CHEIO VS MÍNIMO` (`PARCIAL: SEM JUDGE EXTERNO`) bem enquadrados sem cobrir totem.
- [x] Card final `MENOS PROSA ✓` e status `PARCIAL / AGENTS + / CLAUDE` legíveis no totem da sala `no-prose`.
