# show-me-your-work — Trilha auditável de decisões

- **Skill:** `show-me-your-work`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`41.83 s` · `3.99 MB` · `-14.6 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [show-me-your-work.mp4](../../../public/videos/show-me-your-work.mp4) · [show-me-your-work-poster.jpg](../../../public/videos/show-me-your-work-poster.jpg)
- **Duração medida:** `41.83 s` (112 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `show-me-your-work · Log TSV de decisões e provas`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /show-me-your-work registra decisões e evidências em tabela TSV append-only, explicando as adaptações necessárias no Windows e MiniMax Code.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** depois de horas de trabalho automático numa migração, quem revisa o PR precisa confiar nas escolhas tomadas sem precisar refazer tudo do zero.
- **Regra de ouro da skill (`skills.js`):** manter um log TSV append-only (`ts`, `phase`, `decision`, `why`, `evidence`, `result`) com uma linha por decisão e ponteiro real de evidência (como commit ou PR); quando houver erro, adicionar nova linha de correção sem apagar o histórico e conferir tudo linha por linha no final.
- **Limitação a respeitar (`parcial`):** cita o helper bash `scripts/log.sh`, transcritos em `~/.cursor/projects/` e revisão por subagente de outro fornecedor de modelo; no MiniMax Code/Windows, o arquivo TSV continua funcionando escrevendo as linhas diretamente no mesmo formato.

## Texto falado (`script.txt` — 1 frase por linha)
1. O agente rodou a noite inteira e abriu um pull request gigante para revisar.
2. Só ler o código pronto não mostra o motivo de cada escolha nem o que falhou.
3. A skill show me your work registra as decisões numa tabela TSV auditável.
4. Cada linha guarda fase, decisão, motivo, resultado e uma evidência real, como o commit.
5. O histórico só cresce: se algo deu errado, entra linha nova corrigindo, sem apagar antes.
6. No fim, confere cada linha do registro contra o que aconteceu no repositório.
7. Como o script bash e o revisor externo não rodam iguais no Windows e MiniMax Code, escreva direto no TSV.
8. Trilha clara transforma revisão cega em confiança.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,3s | Gancho | 1 | Monitor na praça exibe `COMO CONFIAR?` (`PR GIGANTE APÓS A NOITE` · `Só código pronto na tela` · `POR QUE DECIDIU ASSIM?`) | `COMO CONFIAR?` · `PR GIGANTE APÓS A NOITE` | Pluck atento |
| 4,3–8,8s | Problema | 2 | No escritório, `SÓ RESULTADO FINAL` e `HISTÓRICO APAGADO` viram alarme vermelho no frame 189 (`MEDO DE MERGEAR! ✖` / `ZERO RASTREIO! ✖`) | `CAIXA PRETA AUTOMÁTICA` → `REVISÃO CEGA! ✖` | Whoosh + batida grave + buzzer |
| 8,8–38,0s | Virada `/show-me-your-work` | 3–7 | Na Casa de Explicação (`/show-me-your-work`), exibe `SHOW-ME-YOUR-WORK`, `1. LINHA POR DECISÃO`, `2. HISTÓRICO SÓ CRESCE`, `3. AUDITORIA FINAL NO REPO` e em `31,1s` o card âmbar `PARCIAL WIN / MCODE` (`✓ Escreva direto no TSV padrão`) | `1. LINHA POR DECISÃO` · `2. HISTÓRICO SÓ CRESCE` · `3. AUDITORIA FINAL NO REPO` · `PARCIAL WIN / MCODE` | Whoosh + stamps + key clicks |
| 38,0–41,8s | Payoff | 8 | No frame 1140 vira esmeralda `TRILHA AUDITÁVEL ✓` com luz dourada e selo `PRONTO ✓` | `TRILHA AUDITÁVEL ✓` · `CAIXA DE VIDRO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Colunas e regras da tabela TSV resumidas sem cortar nas margens de `1080×1920`.
- [x] Cartões `2. HISTÓRICO SÓ CRESCE` (`APPEND-ONLY`) e `PARCIAL WIN / MCODE` nítidos e sem sobreposição.
- [x] Painel final `TRILHA AUDITÁVEL ✓` e totem `PRONTO ✓` legíveis na miniatura da sala.
