# principle-prove-it-works — O botão que só compilou

- **Skill:** `principle-prove-it-works`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 1 rodada)` (`44.40 s` · `4.55 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-prove-it-works.mp4](../../../public/videos/principle-prove-it-works.mp4) · [principle-prove-it-works-poster.jpg](../../../public/videos/principle-prove-it-works-poster.jpg)
- **Duração medida:** `44.40 s` (114 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-prove-it-works · Prova real, não compila`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-prove-it-works exige validar o resultado no artefato real em vez de confiar em typecheck ou console sem erros.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o agente afirma que o cadastro funciona porque o typecheck passou, mas nunca clicou no botão Salvar para ver a linha gravada no banco; numa migração de 200 arquivos, confia no "sem erros" do console em vez de gerar prova determinística.
- **Regra de ouro da skill (`skills.js`):** conferir o resultado diretamente no artefato real (página aberta, banco gravado, arquivo de comparação determinística), nunca em proxy ou em "compilou".

## Texto falado (`script.txt` — 1 frase por linha)
1. Cadastro pronto e funcionando! Só que ninguém clicou no botão salvar.
2. O agente rodou o typecheck, viu zero erros e já comemorou vitória.
3. Mas na página real, o clique nem chega no banco de dados!
4. Compilar não prova que funciona, só prova que o compilador não reclamou.
5. O princípio prove it works troca o achismo por evidência real.
6. Primeiro, você abre o sistema de verdade e aperta o botão.
7. Depois, confere a linha gravada no banco batendo com o que foi enviado.
8. Em lote grande, um script determinístico roda duas vezes e grava a prova em arquivo.
9. O resultado real aparece na sua frente, provado no artefato.
10. Só aí marque a tarefa como pronta!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,1s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"BOTÃO SALVAR COM TEIA"` · `"Ninguém clicou na página!"`) | `PRONTO SEM TESTAR?` · `CADÊ A PROVA REAL?` | Pluck atento |
| 5,1–18,6s | Problema | 2–4 | No escritório (`stage2`), `devB` diante dos painéis `COMPILOU ≠ FUNCIONA` (`leftScreen`) e `CONFIANDO EM PROXY` (`rightScreen`); no frame `213`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `TYPECHECK PASSOU (0 ERROS)` → `NO BANCO NÃO CHEGOU! ✖` (`BANCO VAZIO! ✖` / `ZERO EVIDÊNCIA! ✖`) | Whoosh + batida grave + buzzer |
| 18,6–41,2s | Virada `/principle-prove-it-works` | 5–9 | Em Bairro da Execução (`/principle-prove-it-works`), `mainScreen` + `statusScreen` percorrem `PROVE IT WORKS`, `1. CLICA DE VERDADE`, `2. LÊ NO BANCO DE DADOS` e `3. PROVA EM LOTE GRANDE`; no frame `1103` (`step6`) muda para esmeralda `EVIDÊNCIA NA MÃO ✓` | `PROVE IT WORKS` · `1. CLICA DE VERDADE` · `2. LÊ NO BANCO DE DADOS` · `3. PROVA EM LOTE GRANDE` → `EVIDÊNCIA NA MÃO ✓` | Whoosh + stamps + key clicks |
| 41,2–44.40s | Payoff | 10 | No frame `1236` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `PROVADO ✓` | `EVIDÊNCIA NA MÃO ✓` · `PROVADO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-prove-it-works` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`COMPILOU ≠ FUNCIONA`) e `rightScreen` (`CONFIANDO EM PROXY`) legíveis antes e depois do impacto (`frame 213`) sem cobrir `devB`.
- [x] Palco `Bairro da Execução` (`#5b9bd5`), pedestal `statusScreen`, painel final `EVIDÊNCIA NA MÃO ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
