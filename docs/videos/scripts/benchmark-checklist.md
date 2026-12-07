# benchmark-checklist — Esse ganho de 30% é real ou sorte?

- **Skill:** `benchmark-checklist`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.5/10 · 1 rodada)` (`44.50 s` · `4.22 MB` · `-14.0 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [benchmark-checklist.mp4](../../../public/videos/benchmark-checklist.mp4) · [benchmark-checklist-poster.jpg](../../../public/videos/benchmark-checklist-poster.jpg)
- **Duração medida:** `44.50 s` (118 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`, ajuste fino `1.025x`)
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
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,1s | Gancho | 1 | Monitor na praça exibe `1 RUN SÓ?` (`TROFÉU +30% NO PR!` · `Sem checar variação ou erro` · `GANHO REAL OU SORTE?`) | `1 RUN SÓ?` · `TROFÉU +30% NO PR!` | Pluck atento |
| 5,1–10,2s | Problema | 2 | No escritório, `SOLTOU +30% NO PR` e `FALHAS OCULTAS` viram alarme vermelho no frame 222 (`PASSOU VERGONHA! ✖` / `CONTA NÃO FECHA! ✖`) | `BENCHMARK DE 1 RODADA` → `NÚMERO INFLADO! ✖` | Whoosh + batida grave + buzzer |
| 10,2–40,7s | Virada `/benchmark-checklist` | 3–8 | No Laboratório (`/benchmark-checklist`), exibe `BENCHMARK-CHECKLIST`, `1. CONFERE O SCRIPT`, `2. TETO DA LEI DE AMDAHL` (`10% -> máx ~11% total`), `3. 5X ALTERNADO A-B-A-B-A` e em `35,5s` o card âmbar `PARCIAL NO WINDOWS` (`uptime, top e strace são Linux`) | `1. CONFERE O SCRIPT` · `2. TETO DA LEI DE AMDAHL` · `3. 5X ALTERNADO A-B-A-B-A` · `PARCIAL NO WINDOWS` | Whoosh + stamps + key clicks |
| 40,7–44,5s | Payoff | 9 | No frame 1220 vira esmeralda `NÚMERO CONFIÁVEL ✓` com luz dourada e selo `PRONTO ✓` | `NÚMERO CONFIÁVEL ✓` · `EVIDÊNCIA HONESTA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Teto de Amdahl (`Parte de 10% -> máx ~11% total`) e alternância `5X ALTERNADO A-B-A-B-A` legíveis com margem lateral em `1080×1920`.
- [x] Card âmbar `PARCIAL NO WINDOWS` (`uptime, top e strace são Linux`) sem sobrepor os painéis vizinhos.
- [x] Painel final `NÚMERO CONFIÁVEL ✓` e totem `PRONTO ✓` legíveis em miniatura.
