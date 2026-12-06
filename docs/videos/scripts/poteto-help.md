# poteto-help — O balcão de informações da Vila

- **Skill:** `poteto-help`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`41.60 s` · `4.05 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [poteto-help.mp4](../../../public/videos/poteto-help.mp4) · [poteto-help-poster.jpg](../../../public/videos/poteto-help-poster.jpg)
- **Duração medida:** `41.60 s` (114 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `poteto-help · O mapa das 60 skills`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /poteto-help aponta a skill exata e entrega um prompt pronto sem iniciar trabalho por conta própria, com nota sobre atalhos exclusivos do Cursor.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o dev quer saber qual skill revisa um PR ou como provar que uma mudança no app funciona, mas se perde no catálogo ou recebe resposta vaga de um agente que já sai editando código.
- **Regra de ouro da skill (`skills.js`):** consultar a tabela do `poteto-help`, indicar o comando exato (como `/blast-radius` ou `/create-verification-skill`), entregar um prompt pronto de `references/recipes.md` com o link da fonte e não iniciar nenhuma tarefa antes da ordem do usuário.
- **Limitação a respeitar (`parcial`):** indicações como `/add-plugin pstack`, Custom Mode do Cursor, `/loop`, `/create-skill` e `~/.cursor/rules/pstack-models.mdc` pertencem apenas ao Cursor e não funcionam no MiniMax Code.

## Texto falado (`script.txt` — 1 frase por linha)
1. Sessenta skills na vila, e você só quer saber qual usar para revisar um PR.
2. Sem mapa, você pergunta no chat, ganha um textão e o agente já sai mexendo no código.
3. A skill poteto help funciona como o balcão de informações da vila.
4. Primeiro, ela consulta o catálogo e aponta o comando exato, como blast radius para revisar diffs.
5. Depois, entrega um prompt pronto das receitas oficiais junto do link da fonte.
6. Lembre que atalhos como Custom Mode, loop e rules do Cursor ficam de fora no MiniMax Code.
7. Mas o principal funciona: ela entrega o comando certo sem iniciar trabalho sem sua ordem.
8. Perguntou, achou a skill e foi direto ao ponto.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,9s | Gancho | 1 | Monitor na praça exibe `60 SKILLS NA VILA` (`QUAL PARA PR?` · `Você pergunta no chat...` · `ACHE A SKILL CERTA!`) | `60 SKILLS NA VILA` · `QUAL PARA PR?` | Pluck atento |
| 4,9–10,6s | Problema | 2 | No escritório, `SEM MAPA` e `AGENTE APRESSADO` viram alarme vermelho no frame 224: `TEXTÃO SEM MAPA! ✖` / `ATROPEOU TUDO! ✖` | `CHUTE + EDIÇÃO PRECOCE` → `TEXTÃO SEM MAPA! ✖` | Whoosh + batida grave + buzzer |
| 10,6–32,1s | Virada `/poteto-help` | 3–6 | Na Torre do Modo (`/poteto-help · MODO`), exibe `BALCÃO /poteto-help`, `1. APONTA O COMANDO` (`$ /blast-radius`), `2. PROMPT DAS RECEITAS` (`references/recipes.md`) e `3. MODO LOCAL (MCODE)` (`PARCIAL / SÓ LOCAL`) | `BALCÃO /poteto-help` · `1. APONTA O COMANDO` · `2. PROMPT DAS RECEITAS` · `3. MODO LOCAL (MCODE)` | Whoosh + stamps + key clicks |
| 32,1–41,6s | Payoff | 7–8 | No frame 963 vira esmeralda `ZERO ATROPELO ✓` (`DIRETO AO PONTO ✓`); no frame 1135 luz dourada + selo `PRONTO ✓` | `ZERO ATROPELO ✓` · `DIRETO AO PONTO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Telas `SEM MAPA` e `AGENTE APRESSADO` alinhadas com zero sobreposição no impacto do frame 224.
- [x] Cartões `1. APONTA O COMANDO`, `2. PROMPT DAS RECEITAS` e `3. MODO LOCAL (MCODE)` legíveis sem corte de margem em `1080×1920`.
- [x] Totem `CATÁLOGO` → `PARCIAL / SÓ LOCAL` → `PRONTO ✓` legível também na miniatura da sala `poteto-help`.
