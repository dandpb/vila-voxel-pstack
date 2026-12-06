# benchmark-checklist — Esse ganho de 30% é real ou sorte?

- **Skill:** `benchmark-checklist`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–38 s (118 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `benchmark-checklist · Auditoria de números de performance`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /benchmark-checklist valida ganhos de velocidade com repetições alternadas, conta de teto e verificação de erros.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um PR anuncia exportação 30% mais rápida ou um ganho de 8% medido numa única rodada, sem checar o gargalo real, o aquecimento ou se houve erros silenciosos dentro da região medida.
- **Regra de ouro da skill (`skills.js`):** escrever a afirmação exata antes, ler o script de medição, conferir o gargalo real (lei de Amdahl: acelerar uma etapa de 10% dá no máximo ~11% no total), rodar cada lado pelo menos 5 vezes alternando, reportar mediana e faixa, e marcar inconclusivo se faltou aquecimento ou contagem de erros.
- **Limitação a respeitar (`parcial`):** a checagem de sistema da skill exige comandos Linux (`uptime`, `nproc`, `top`, `strace`), que não existem no Windows nativo.

## Texto falado (`script.txt` — 1 frase por linha)
1. O pull request promete ganho de trinta por cento, mas o benchmark rodou uma vez só.
2. Publicar número sem checar variação, erros e gargalo é convite para passar vergonha.
3. A skill benchmark checklist audita o número antes de você colar na descrição.
4. Primeiro, lê o script e confirma se o trabalho rodou dentro do trecho medido.
5. Depois, calcula o teto: acelerar uma parte de dez por cento nunca dá trinta.
6. Aí roda cada lado cinco vezes alternando, olhando mediana, faixa e falhas escondidas.
7. Se faltou aquecimento ou o ganho empata com o ruído, marca como inconclusivo.
8. Lembre que comandos como uptime, top e strace são Linux e faltam no Windows.
9. Número honesto vem com faixa, limite e evidência.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Troféu gigante `+30% RÁPIDO!` brilha em cima de um cronômetro com apenas `1 RUN` escrito na base | `1 RUN SÓ?` | Fanfarra falsa cortada |
| 5–10s | Problema | 2 | Barra de gráfico pula loucamente de `+30%` para `-5%` enquanto erros vermelhos escapam por baixo da mesa | `RUÍDO E ERRO` | Ruído estático |
| 10–31s | Virada `/benchmark-checklist` | 3–8 | Placa `/benchmark-checklist` abre barra de orçamento (`10% DO RUN -> MÁX 11%`); alterna blocos A e B 5 vezes (`A-B-A-B-A`), exibe mediana + faixa estreita e contador `0 ERROS`; selo lateral discreto indica `uptime/strace = Linux` | `1. CHECA TETO` · `2. 5X ALTERNADO` · `3. CONTA ERROS` | Tick de cronômetro x5 + carimbo |
| 31–38s | Payoff | 9 | Placa final `MEDIANA + FAIXA` substitui o troféu inflado com selo verde confiável | `NÚMERO CONFIÁVEL` | Som de confirmação |

## Look-Check obrigatório antes do render total
- [ ] Barra de proporção da Lei de Amdahl (`10% -> máx 11%`) centralizada e com rótulos curtos sem encostar nas bordas de `1080×1920`.
- [ ] Alternância `A B A B A` das 5 rodadas visível em sequência horizontal compacta ou vertical sem cortar os quadradinhos.
- [ ] Selo `Linux: uptime / strace` posicionado abaixo do gráfico sem cobrir o número da mediana.
