# principle-migrate-callers-then-delete-legacy-apis — Migrou tudo? Enterra o legado

- **Skill:** `principle-migrate-callers-then-delete-legacy-apis`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.8/10 · 1 rodada)` (`43.33 s` · `4.36 MB` · `-14.3 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-migrate-callers-then-delete-legacy-apis.mp4](../../../public/videos/principle-migrate-callers-then-delete-legacy-apis.mp4) · [principle-migrate-callers-then-delete-legacy-apis-poster.jpg](../../../public/videos/principle-migrate-callers-then-delete-legacy-apis-poster.jpg)
- **Duração medida:** `43.33 s` (109 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-migrate-callers-then-delete-legacy-apis · Migra e apaga junto`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-migrate-callers-then-delete-legacy-apis atualiza todos os chamadores e remove a API antiga no mesmo commit, sem camada de compatibilidade.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** `getUser(id)` vira `findUser(id)`, mas o time deixa a função antiga e a flag `USE_LEGACY_USER` vivas "só por segurança", além de testes presos a detalhes internos; meses depois ninguém sabe qual API usar.
- **Regra de ouro da skill (`skills.js`):** migrar todos os chamadores, atualizar os testes para o novo contrato e apagar a API antiga e flags de compatibilidade na mesma onda.

## Texto falado (`script.txt` — 1 frase por linha)
1. Nasceu uma função nova e bonita, mas a antiga ficou lá por precaução.
2. Seis meses depois, metade do time usa a nova e metade mantém o fóssil vivo!
3. Camada de compatibilidade eterna vira labirinto onde ninguém sabe qual código vale.
4. O princípio migrate callers then delete legacy apis corta o cordão umbilical na hora.
5. Primeiro, atualize todos os doze chamadores para a assinatura nova no mesmo lote.
6. Depois, reescreva os testes para validar o contrato atual, não detalhes velhos.
7. Por fim, apague a função antiga e a flag de legado no mesmo commit.
8. Sobra um único caminho limpo no repositório inteiro.
9. Migrou tudo? Então enterra o legado hoje mesmo!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,5s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"findUser() NOVA E BONITA"` · `"getUser() ficou com teia..."`) | `2 APIS VIVAS?` · `POR QUE MANTER O FÓSSIL?` | Pluck atento |
| 4,5–14,9s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `6 MESES DEPOIS` (`leftScreen`) e `FLAG USE_LEGACY_USER` (`rightScreen`); no frame `207`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `COMPATIBILIDADE ETERNA` → `LABIRINTO DE LEGADO! ✖` (`CÓDIGO DIVIDIDO! ✖` / `NUNCA APAGA! ✖`) | Whoosh + batida grave + buzzer |
| 14,9–38,5s | Virada `/principle-migrate-callers-then-delete-legacy-apis` | 4–8 | Em Bairro da Execução (`/principle-migrate-callers-then-delete-legacy-apis`), `mainScreen` + `statusScreen` percorrem `MIGRATE THEN DELETE`, `1. MIGRA CHAMADORES`, `2. TESTE DO CONTRATO` e `3. APAGA NO MESMO COMMIT`; no frame `1056` (`step6`) muda para esmeralda `1 CAMINHO SÓ ✓` | `MIGRATE THEN DELETE` · `1. MIGRA CHAMADORES` · `2. TESTE DO CONTRATO` · `3. APAGA NO MESMO COMMIT` → `1 CAMINHO SÓ ✓` | Whoosh + stamps + key clicks |
| 38,5–43.33s | Payoff | 9 | No frame `1156` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `REPO LIMPO ✓` | `1 CAMINHO SÓ ✓` · `REPO LIMPO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-migrate-callers-then-delete-legacy-apis` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`6 MESES DEPOIS`) e `rightScreen` (`FLAG USE_LEGACY_USER`) legíveis antes e depois do impacto (`frame 207`) sem cobrir `devB`.
- [x] Palco `Bairro da Execução` (`#5b9bd5`), pedestal `statusScreen`, painel final `1 CAMINHO SÓ ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
