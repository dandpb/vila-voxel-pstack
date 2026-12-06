# principle-test-behavior-not-implementation — Testa o contrato, não a engrenagem

- **Skill:** `principle-test-behavior-not-implementation`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~36–40 s (125 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Dev troca 1 engrenagem dentro de uma caixa fechada e um painel com 20 luzes dispara vermelho | `REFACTOR QUEBROU TUDO?` | Alarme 20 luzes |
| 4–13s | Problema | 2–3 | Caixa abre mostrando garras do teste grudadas na engrenagem privada `formatarValor()`; ao lado, um selo frouxo `toBeTruthy()` deixa passar um bug gigante | `PRESO NO PRIVADO` | Metal rangendo + erro bobo |
| 13–30s | Virada `/principle-test-behavior-not-implementation` | 4–7 | Placa `/principle-test-behavior-not-implementation` fecha a tampa da caixa, move o sensor para a porta de saída (`R$ 19,90` exato), e simula 1 defeito rápido onde o sensor morde e barra na hora | `1. API PÚBLICA` · `2. SAÍDA EXATA` · `3. MORDE O BUG` | Tampa fechando + mordida mecânica + bip |
| 30–36s | Payoff | 8–9 | Dev troca as engrenagens internas à vontade enquanto a saída continua `R$ 19,90` e todas as 20 luzes ficam verdes | `REFACTOR SEGURO` | Engrenagem suave + acorde verde |

## Look-Check obrigatório antes do render total
- [ ] Caixa da função com tampa aberta vs. fechada bem centralizada para o sensor externo não sair das margens `1080×1920`.
- [ ] Texto `R$ 19,90` e `toBeTruthy()` grandes o bastante para leitura clara no totem da sala.
- [ ] Painel de 20 luzes posicionado no terço superior sem colidir com a caixa nem com o título.
