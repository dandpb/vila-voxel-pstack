# principle-migrate-callers-then-delete-legacy-apis — Migrou tudo? Enterra o legado

- **Skill:** `principle-migrate-callers-then-delete-legacy-apis`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~34–38 s (109 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Bloco dourado `findUser()` nasce brilhando ao lado de um bloco empoeirado `getUser()` com teia | `2 APIS VIVAS?` | Brilho + vento seco |
| 4–13s | Problema | 2–3 | Placa `6 MESES DEPOIS`: 12 cabos ligam metade em `getUser()`, metade em `findUser()` e uma caixa `USE_LEGACY_USER` pisca confusa | `LABIRINTO DE LEGADO` | Fios enroscando + alerta |
| 13–30s | Virada `/principle-migrate-callers-then-delete-legacy-apis` | 4–8 | Placa `/principle-migrate-callers-then-delete-legacy-apis` religa os 12 cabos direto em `findUser()`, atualiza o card `TESTE DO CONTRATO` e joga `getUser()` + `USE_LEGACY` numa lixeira com selo `MESMO COMMIT` | `1. MIGRA CHAMADORES` · `2. ATUALIZA TESTES` · `3. APAGA LEGADO` | Clique de cabos + lixeira fechando |
| 30–35s | Payoff | 9 | Repositório exibe uma única estrada azul reta até `findUser()`, sem desvios nem flags | `1 CAMINHO SÓ` | Acorde limpo |

## Look-Check obrigatório antes do render total
- [ ] Os 12 cabos e os blocos `getUser()` / `findUser()` empilhados verticalmente (cima/baixo) para não estreitar demais em `1080×1920`.
- [ ] Selo `MESMO COMMIT` visível sem cobrir o nome da função nova.
- [ ] Textos da virada curtos (2 palavras) para leitura rápida no totem da sala.
