# arena — A disputa das três soluções no cadastro

- **Skill:** `arena`
- **Bairro:** Ponte do Paralelismo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.8/10 · 2 rodadas)` (`41.87 s` · `4.24 MB` · `-14.6 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [arena.mp4](../../../public/videos/arena.mp4) · [arena-poster.jpg](../../../public/videos/arena-poster.jpg)
- **Duração medida:** `41.88 s` de narração / `41.87 s` no MP4 (113 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`, fallback `uórk-tri` / `MiniMáx Côude` em `gen_tts.py`)
- **Título no catálogo (`videos.js`):** `arena · Compete, avalia e enxerta o melhor`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /arena cria critérios claros, compara soluções em pastas separadas e combina as melhores partes numa base vencedora.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o wizard de cadastro travou porque há divergência sobre o formato do finish (salvar tudo no fim vs. salvar por etapa); escolher no chute ou misturar na mão quebra o fluxo.
- **Regra de ouro da skill (`skills.js`):** definir uma rubrica de 3 a 6 critérios antes da disputa, gerar N soluções paralelas isoladas, eleger a base vencedora pela rubrica e enxertar apenas os melhores trechos das perdedoras.
- **Limitação a respeitar (`parcial`):** no MiniMax Code não há `~/.cursor/rules/pstack-models.mdc`, `Task tool com model slug nomeado`, `git worktree` automático nem `subagent_type generalPurpose`; todos os candidatos usam o mesmo modelo em pastas distintas no lugar de worktrees.

## Texto falado (`script.txt` — 1 frase por linha)
1. O cadastro travou e o time não concorda com o melhor caminho!
2. Um dev quer salvar tudo no final, outro prefere salvar passo a passo.
3. Escolher no chute ou misturar tudo na mão costuma quebrar o fluxo inteiro.
4. A skill arena coloca as ideias para competir em paralelo.
5. Primeiro, define de três a seis critérios do que faz uma entrega boa.
6. Depois, cada solução nasce em pasta separada, sem copiar a rival.
7. Mesmo sem worktree nem troca de modelo no MiniMax Code, a disputa funciona igual.
8. A banca avalia, elege a base vencedora e enxerta só o melhor das outras.
9. Em vez de apostar numa tentativa só, você fica com a campeã reforçada!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–3,5s | Gancho | 1 | Monitor na praça exibe `CADASTRO TRAVADO` com pergunta `QUAL É O MELHOR?` (`FINAL vs PASSO A PASSO`) e `TIME DIVIDIDO!` | `CADASTRO TRAVADO` · `QUAL É O MELHOR?` · `TIME DIVIDIDO!` | Pluck inocente |
| 3,5–12,7s | Problema | 2–3 | À esquerda, `NO CHUTE` (`SEM CRITÉRIO...` → `APOSTA CEGA! ✖`); à direita, `MISTURA NA MÃO` explode em `FLUXO QUEBROU! ✖` no frame 295 | `DUAS IDEIAS OPOSTAS` → `MISTURA QUEBRA TUDO!` · `FLUXO QUEBROU! ✖` | Whoosh + batida grave + buzzer |
| 12,7–31,4s | Virada `/arena` | 4–7 | Na Ponte (`/arena · DISPUTA PARALELA`), define `1. RUBRICA (3–6 CRITÉRIOS)`, constrói em `2. PASTAS ISOLADAS` (`pasta-a/`, `pasta-b/`, `pasta-c/`) com dev digitando (`type`), e registra limite `parcial` (`✖ Sem git worktree automático`, `✓ MESMO MODELO EM PASTAS!`) | `SKILL ARENA` · `1. RUBRICA (3–6 CRITÉRIOS)` · `2. PASTAS ISOLADAS` · `3. MODO LOCAL (MCODE)` · `PARCIAL / SÓ LOCAL` | Whoosh + stamp + key clicks + stamp |
| 31,4–41,9s | Payoff | 8–9 | No frame 943, luz clara + tela verde `CAMPEÃ REFORÇADA ✓` + pedestal `BASE B ✓ / ENXERTO ✓` viram em uníssono; no frame 1093 cai selo `PRONTO ✓` com os dois devs em Z escalonado | `CAMPEÃ REFORÇADA ✓` · `MELHOR BASE + ENXERTO!` · `BASE B ✓ / ENXERTO ✓` · `PRONTO ✓` | Stamp + chime cristalino |

## Look-Check obrigatório antes do render total
- [x] Colunas `NO CHUTE` / `MISTURA NA MÃO`, cartões `pasta-a/b/c` e devs escalonados em `Z` (`0.72` / `1.02`) cabem dentro das margens de `1080×1920` sem cortar rótulos nem cobrir texto.
- [x] Efeitos `fxBurst` posicionados fora do letreiro e do pedestal (`[30.72, 1.35]` e `[33.52, 3.68]`) para nunca sobrepor texto em `qa_sheet.jpg`.
- [x] Etiquetas `pasta-a/b/c`, pedestal `32px+` e selo `CAMPEÃ REFORÇADA ✓` legíveis em `720×1280` e no totem da sala `arena`.
