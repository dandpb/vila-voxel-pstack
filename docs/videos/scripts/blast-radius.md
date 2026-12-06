# blast-radius — O cache que parecia inofensivo

- **Skill:** `blast-radius`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (113 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `blast-radius · O que quebra fora do diff`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /blast-radius descobre efeitos colaterais fora do diff e prova o fato de segurança com execução real.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um diff pequeno mexe em `evictExpired` no cache; olhando só o arquivo alterado, tudo parece inofensivo, mas pode apagar entrada viva ou quebrar outro consumidor fora do diff.
- **Regra de ouro da skill (`skills.js`):** identificar o fato que tornaria a mudança segura, inspecionar o código real das dependências (onde o `grep` não enxerga), pontuar riscos e rodar um script executável que falha alto se a suposição for falsa.

## Texto falado (`script.txt` — 1 frase por linha)
1. Um diff de cinco linhas no cache. O que poderia dar errado?
2. Olhando só para o arquivo alterado, parece inofensivo!
3. Mas ninguém viu que outro serviço lê o mesmo cache, e itens vivos podiam sumir do nada.
4. Antes do merge, a skill blast radius mede o tamanho da explosão fora do diff.
5. Primeiro, ela define o fato de segurança: só entradas expiradas podem sair da memória.
6. Em vez de confiar no nome da função, lê o código real da biblioteca na versão do projeto.
7. Depois, escreve e roda um script que testa a função de verdade e grita alto se uma chave viva sumir!
8. Risco comprovado vira correção antes da produção sentir o impacto.
9. Nunca confie no tamanho do diff. Prove o raio de impacto!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Monitor mostra diff minúsculo (`+3 / -2 linhas`) com selo fofo `"DIFF PEQUENO"` | `+3 / -2 LINHAS` | Som inocente |
| 4–13s | Problema | 2–3 | Câmera dá zoom out e revela onda de choque atingindo módulo vizinho de `Sessões Vivas` apagando cards verdes | `FORA DO DIFF!` | Onda grave + vidro trincando |
| 13–30s | Virada `/blast-radius` | 4–7 | Scanner `/blast-radius` desenha círculo de radar ao redor do cache; fixa placa `FATO: SÓ APAGA MORTAS`, abre código real da lib (`node_modules/cache`) e roda script executável que dispara alerta vermelho pegando a falha oculta | `1. FATO DE SEGURANÇA` · `2. CÓDIGO REAL` · `3. PROVA EXECUTÁVEL` | Radar ping + teclado + alarme capturado |
| 30–38s | Payoff | 8–9 | Correção aplicada; script roda novamente e trava escudo azul/verde em todo o raio de módulos ligados | `RAIO MAPEADO · MERGE SEGURO` | Pulso de escudo |

## Look-Check obrigatório antes do render total
- [ ] Anéis do radar `/blast-radius` centrados no eixo sem sair da borda lateral em `1080×1920`.
- [ ] Etiqueta `FORA DO DIFF!` posicionada claramente acima dos módulos afetados, nunca cruzando rostos dos personagens.
- [ ] Texto do script executável resumido a 2–3 tokens claros (`evictExpired()` → `FALHOU: CHAVE VIVA!`).
