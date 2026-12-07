# principle-test-behavior-not-implementation — Testa o contrato, não a engrenagem

- **Skill:** `principle-test-behavior-not-implementation`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.8/10 · 1 rodada)` (`42.83 s` · `4.44 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-test-behavior-not-implementation.mp4](../../../public/videos/principle-test-behavior-not-implementation.mp4) · [principle-test-behavior-not-implementation-poster.jpg](../../../public/videos/principle-test-behavior-not-implementation-poster.jpg)
- **Duração medida:** `42.83 s` (125 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-test-behavior-not-implementation · Testa comportamento`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-test-behavior-not-implementation aponta testes para o contrato público com asserções exatas em vez de prender helpers internos.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** testes chamam o helper privado `formatarValor` e quebram em todo refactor mesmo quando o resultado público não mudou, ou usam asserções frouxas como `expect(resultado).toBeTruthy()` que deixam bugs passarem.
- **Regra de ouro da skill (`skills.js`):** testar apenas o comportamento observável pelo usuário do código (entradas e saídas da API pública, valor exato ou tipo de erro esperado), provando que o teste falha quando o comportamento quebra.

## Texto falado (`script.txt` — 1 frase por linha)
1. O dev melhorou uma função interna sem mudar nada na tela, e vinte testes ficaram vermelhos!
2. O teste estava grampeado num helper privado em vez de checar o resultado real.
3. Pior ainda é quando o teste só checa se voltou algo verdadeiro e deixa o bug passar.
4. O princípio test behavior not implementation testa só o que o usuário do código enxerga.
5. Primeiro, aponte o teste para a função pública usando entradas concretas do requisito.
6. Exija o valor exato de saída ou o tipo de erro certo, nunca frase vaga.
7. Quebre a lógica de propósito para provar que o teste realmente morde o defeito.
8. Agora você refatora o motor por dentro com o painel inteiro verde.
9. Teste o contrato de fora, nunca a engrenagem escondida!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,7s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"20 TESTES VERMELHOS!"` · `"Nada mudou na saída da tela"`) | `REFACTOR QUEBROU TUDO?` · `ONDE O TESTE ESTAVA PRESO?` | Pluck atento |
| 5,7–14,3s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `GRAMPEADO NO HELPER` (`leftScreen`) e `ASSERÇÃO FROUXA` (`rightScreen`); no frame `232`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `TESTE FRÁGIL OU FROUXO` → `PRESO NO PRIVADO! ✖` (`TRAVA O REFACTOR! ✖` / `TESTE MENTIROSO! ✖`) | Whoosh + batida grave + buzzer |
| 14,3–38,6s | Virada `/principle-test-behavior-not-implementation` | 4–8 | Em Bairro da Execução (`/principle-test-behavior-not-implementation`), `mainScreen` + `statusScreen` percorrem `TEST BEHAVIOR`, `1. APONTA P/ API PÚBLICA`, `2. SAÍDA EXATA, NADA VAGO` e `3. PROVA QUE MORDE O BUG`; no frame `1029` (`step6`) muda para esmeralda `REFACTOR SEGURO ✓` | `TEST BEHAVIOR` · `1. APONTA P/ API PÚBLICA` · `2. SAÍDA EXATA, NADA VAGO` · `3. PROVA QUE MORDE O BUG` → `REFACTOR SEGURO ✓` | Whoosh + stamps + key clicks |
| 38,6–42.83s | Payoff | 9 | No frame `1157` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `CONTRATO FIRME ✓` | `REFACTOR SEGURO ✓` · `CONTRATO FIRME ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-test-behavior-not-implementation` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`GRAMPEADO NO HELPER`) e `rightScreen` (`ASSERÇÃO FROUXA`) legíveis antes e depois do impacto (`frame 232`) sem cobrir `devB`.
- [x] Palco `Bairro da Execução` (`#5b9bd5`), pedestal `statusScreen`, painel final `REFACTOR SEGURO ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
