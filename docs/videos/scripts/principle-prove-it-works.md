# principle-prove-it-works — O botão que só compilou

- **Skill:** `principle-prove-it-works`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (109 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
9. Só marque como pronto quando o resultado real aparecer na sua frente!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Card verde brilhante `PRONTO!` cai sobre um botão `SALVAR` gigante coberto de teia de aranha | `PRONTO SEM TESTAR?` | Pop festivo + zumbido |
| 4–13s | Problema | 2–4 | Personagem aperta `typecheck`, vê selo `0 ERROS` e sai dançando; câmera desce até o banco de dados vazio com uma mosca saindo | `TYPECHECK ≠ FUNCIONA` | Carimbo falso + grilo |
| 13–30s | Virada `/principle-prove-it-works` | 5–8 | Placa `/principle-prove-it-works` traz o personagem de volta: dedo clica `SALVAR`, lupa inspeciona linha gravada no banco e script roda `2x` gerando `diff = 0` | `1. CLICA DE VERDADE` · `2. LÊ NO BANCO` · `3. PROVA EM ARQUIVO` | Clique firme + scan + bip dupla |
| 30–36s | Payoff | 9 | Linha aparece brilhando no banco e carimbo `PROVADO` trava sobre a tarefa concluída | `EVIDÊNCIA NA MÃO` | Encaixe verde |

## Look-Check obrigatório antes do render total
- [ ] Botão `SALVAR` e banco de dados posicionados em planos verticais distintos (topo vs. base) para não colidirem em `1080×1920`.
- [ ] Texto da linha gravada no banco curto e legível (`id: 42 · ok`) mesmo na miniatura do totem 3D.
- [ ] Nenhum selo `PROVADO` ou `0 ERROS` cobre a cabeça do personagem durante a animação.
