# poteto-help — O balcão de informações da Vila

- **Skill:** `poteto-help`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (114 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Dev rodeado por 60 plaquinhas flutuantes girando na Torre do Modo; balão `QUAL PARA PR?` acima da cabeça | `60 SKILLS · QUAL USAR?` | Pop múltiplo + zumbido |
| 4–12s | Problema | 2 | Agente apressado joga textão enrolado na tela e pega chave inglesa para editar arquivos sem permissão | `CHUTE + EDIÇÃO PRECOCE` | Alerta amarelo + erro curto |
| 12–30s | Virada `/poteto-help` | 3–6 | Balcão `/poteto-help` acende em azul; exibe ficha com 1 comando (`/blast-radius`), cartão de prompt pronto, link da fonte e selo lateral discreto `CURSOR ONLY: LOOP/MODE` | `1. ACHA A SKILL` · `2. ENTREGA PROMPT` · `3. LIMITE CURSOR` | Ding de balcão + snap técnico |
| 30–37s | Payoff | 7–8 | Mão do dev pega apenas o cartão do comando certo enquanto o agente espera parado ao fundo | `COMANDO CERTO. ZERO ATROPELO.` | Selo verde |

## Look-Check obrigatório antes do render total
- [ ] Garantir que as plaquinhas flutuantes do Ato 1 não cubram o texto `60 SKILLS · QUAL USAR?` nem o rosto do dev.
- [ ] Cartão de prompt pronto e selo `CURSOR ONLY` empilhados verticalmente com margem lateral folgada em `1080×1920`.
- [ ] Texto `/blast-radius` e títulos das 3 etapas legíveis também em miniatura no totem da sala `poteto-help`.
