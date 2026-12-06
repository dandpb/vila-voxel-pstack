# setup-pstack — A tabela de orçamento dos modelos

- **Skill:** `setup-pstack`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`44.17 s` · `4.19 MB` · `-14.7 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [setup-pstack.mp4](../../../public/videos/setup-pstack.mp4) · [setup-pstack-poster.jpg](../../../public/videos/setup-pstack-poster.jpg)
- **Duração medida:** `44.17 s` (115 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `setup-pstack · Orçamento por papel`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /setup-pstack distribui degraus de raciocínio por papel e atualiza slugs antigos, explicando que ~/.cursor/rules não é lido no MiniMax Code.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** sem configuração clara, todos os papéis (código, painel de revisão, trabalho mecânico) usam o padrão sem controle ou carregam uma `pstack-models.mdc` antiga com `# budget: unlimited` e slugs obsoletos como `gemini-4-neon-high`.
- **Regra de ouro da skill (`skills.js`):** escolher entre `large`, `medium` e `small`, distribuir cada papel na tabela sem passar do teto `xhigh`, atualizar slugs antigos (`gemini-4-neon-xhigh`) e informar exatamente o que mudou.
- **Limitação a respeitar (`parcial`):** grava em `~/.cursor/rules/pstack-models.mdc`, usa `AskQuestion` e valida slugs de modelo específicos do Cursor; no MiniMax Code essa regra de destino não é lida.

## Texto falado (`script.txt` — 1 frase por linha)
1. Será que todo papel do time precisa gastar o modelo mais caro em tarefa simples?
2. Sem regra clara, todo papel usa o padrão, ou trava num arquivo com nomes obsoletos.
3. A skill setup pstack organiza quem usa qual modelo e qual orçamento de raciocínio.
4. Primeiro, você escolhe o degrau: large, medium ou small, respeitando o teto de xhigh.
5. Depois, ela preenche a tabela por papel, separando código, revisão e trabalho mecânico.
6. Se achar uma regra antiga com slugs aposentados, ela atualiza tudo e lista o que trocou.
7. Mas atenção: o arquivo gravado em rules do Cursor não é lido no MiniMax Code.
8. Ainda assim, você define a tabela certa sem torrar raciocínio onde não precisa.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,7s | Gancho | 1 | Monitor na praça exibe `MODELO MAIS CARO?` (`EM TAREFA SIMPLES?` · `Renomear 1 variável` · `TORRANDO RACIOCÍNIO!`) | `MODELO MAIS CARO?` · `TORRANDO RACIOCÍNIO!` | Pluck alerta |
| 4,7–10,5s | Problema | 2 | No escritório, `SEM REGRA CLARA` e `ARQUIVO ANTIGO` escalam no frame 219 para `REGRAS OBSOLETAS! ✖` / `TRAVOU A REVISÃO! ✖` | `ORÇAMENTO DESCONTROLADO` → `REGRAS OBSOLETAS! ✖` | Whoosh + batida grave + buzzer |
| 10,5–38,5s | Virada `/setup-pstack` | 3–7 | Na Torre do Modo (`/setup-pstack · MODO`), exibe `SKILL SETUP-PSTACK`, `1. ESCOLHE O DEGRAU` (`LARGE · MEDIUM · SMALL`, `RACIOCÍNIO SOB MEDIDA`), `2. TABELA POR PAPEL` e `3. ATUALIZA SLUGS`, enquanto o totem troca para `PARCIAL / MCODE / SEM RULES` | `SKILL SETUP-PSTACK` · `1. ESCOLHE O DEGRAU` · `2. TABELA POR PAPEL` · `3. ATUALIZA SLUGS` | Whoosh + key clicks + stamps |
| 38,5–44,2s | Payoff | 8 | No frame 1156 vira esmeralda `ORÇAMENTO CERTO ✓` (`Aviso: MCode não lê rules` · `SEM TORRAR MODELO ✓`) + totem `PRONTO ✓ / NA MEDIDA` | `ORÇAMENTO CERTO ✓` · `SEM TORRAR MODELO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Painéis `1. ESCOLHE O DEGRAU` e `2. TABELA POR PAPEL` dimensionados com folga horizontal sem cortar colunas em `1080×1920`.
- [x] Totem `PARCIAL / MCODE / SEM RULES` separado do monitor principal sem sobreposição com os personagens.
- [x] Títulos `LARGE · MEDIUM · SMALL` e `ORÇAMENTO CERTO ✓` legíveis também no totem da sala `setup-pstack`.
