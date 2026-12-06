# setup-pstack — A tabela de orçamento dos modelos

- **Skill:** `setup-pstack`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (115 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Medidor de energia no máximo treme em cima de um bot que só renomeia uma variável | `MODELO MAX EM TAREFA SIMPLES?` | Alarme de sobrecarga |
| 4–12s | Problema | 2 | Ficha velha `pstack-models.mdc` cheia de teias pisca vermelho em `# budget: unlimited` e `gemini-4-neon-high` | `REGRAS E SLUGS OBSOLETOS` | Buzzer curto + papel amassado |
| 12–30s | Virada `/setup-pstack` | 3–7 | Painel `/setup-pstack` abre 3 botões (`LARGE`, `MEDIUM`, `SMALL`), preenche tabela compacta (`CÓDIGO`, `PAINEL`, `MECÂNICO`) com teto `XHIGH`, corrige slug antigo e exibe faixa de aviso `MCode não lê .cursor/rules` | `1. DEGRAU` · `2. TABELA` · `3. ATUALIZA SLUGS` | Cliques de seletor + carimbo |
| 30–37s | Payoff | 8 | Barras de energia se equilibram: pesada na revisão, leve na tarefa mecânica | `ORÇAMENTO NA MEDIDA` | Acorde verde limpo |

## Look-Check obrigatório antes do render total
- [ ] Tabela de papéis (`CÓDIGO`, `PAINEL`, `MECÂNICO`) dimensionada com folga horizontal para não cortar colunas em `1080×1920`.
- [ ] Barra de aviso sobre `~/.cursor/rules` posicionada na base segura sem cobrir os 3 botões de degrau.
- [ ] Títulos `LARGE / MEDIUM / SMALL` e `ORÇAMENTO NA MEDIDA` legíveis também no totem da sala `setup-pstack`.
