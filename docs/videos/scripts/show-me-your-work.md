# show-me-your-work — Trilha auditável de decisões

- **Skill:** `show-me-your-work`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~34–38 s (112 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Bloco enorme `PR MIGRAÇÃO +2000` cai na mesa do revisor voxel que arregala os olhos | `COMO CONFIAR?` | Baque pesado |
| 5–10s | Problema | 2 | Caixa preta opaca gira mostrando só o resultado final, escondendo todas as escolhas dentro | `CAIXA PRETA` | Zumbido fechado |
| 10–31s | Virada `/show-me-your-work` | 3–7 | Placa `/show-me-your-work` abre tabela TSV rolável com colunas curtas (`DECISÃO`, `MOTIVO`, `COMMIT`); linha errada ganha nova linha verde embaixo sem apagar a anterior (`APPEND-ONLY`); selo lateral mostra `BASH -> TSV DIRETO` no Windows/MCode | `1. TABELA TSV` · `2. SÓ CRESCE` · `3. PROVA REAL` | Máquina de escrever + carimbo |
| 31–38s | Payoff | 8 | Caixa preta vira cubo de vidro transparente com todas as decisões iluminadas e selo `AUDITÁVEL` | `DECISÃO AUDITÁVEL` | Som cristalino |

## Look-Check obrigatório antes do render total
- [ ] Tabela TSV simplificada em no máximo 3 colunas visíveis por tela (`DECISÃO`, `MOTIVO`, `EVIDÊNCIA`) para não cortar nas margens de `1080×1920`.
- [ ] Regra `NUNCA APAGA (APPEND-ONLY)` demonstrada com riscado leve na linha antiga e nova linha verde logo abaixo sem sobreposição.
- [ ] Aviso `Windows / MCode: TSV direto` posicionado no rodapé sem cobrir a última linha da tabela.
