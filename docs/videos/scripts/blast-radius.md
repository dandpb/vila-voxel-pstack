# blast-radius — O cache que parecia inofensivo

- **Skill:** `blast-radius`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (4,27 MB · 42,63 s · -14,5 LUFS · yuv420p · 0 freeze/black)`
- **Duração medida:** `42,62 s` (107 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`, fallback `blést rêidius` em `gen_tts.py`)
- **Título no catálogo (`videos.js`):** `blast-radius · O que quebra fora do diff`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /blast-radius descobre efeitos colaterais fora do diff e prova o fato de segurança com execução real.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um diff pequeno mexe em `evictExpired` no cache; olhando só o arquivo alterado, tudo parece inofensivo, mas pode apagar entrada viva ou quebrar outro consumidor fora do diff.
- **Regra de ouro da skill (`skills.js`):** identificar o fato que tornaria a mudança segura, inspecionar o código real das dependências (onde o `grep` não enxerga), pontuar riscos e rodar um script executável que falha alto se a suposição for falsa.

## Texto falado (`script.txt` — 1 frase por linha)
1. Um diff de cinco linhas no cache. O que poderia dar errado?
2. Olhando só para o arquivo alterado, parece inofensivo!
3. Mas outro serviço lê o mesmo cache, e itens vivos somem sem aviso!
4. Antes do merge, a skill blast radius mede a explosão fora do diff.
5. Primeiro, define o fato de segurança: só entradas expiradas podem sair.
6. Em vez de confiar no nome, lê o código real da biblioteca instalada.
7. Depois, roda um script que testa de verdade e falha alto se uma chave viva sumir!
8. Risco comprovado vira correção antes da produção sentir o impacto.
9. Nunca confie no tamanho do diff. Prove o raio de impacto!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,4s | Gancho | 1 | Monitor na praça mostra diff minúsculo (`+3 / -2 linhas`) com chamada `cache.evictExpired()` e selo verde | `DIFF PEQUENO` · `+3 / -2 linhas` · `cache.evictExpired()` | Pluck inocente |
| 4,4–13,5s | Problema | 2–3 | No escritório, coluna `cache.ts` (`PARECIA OK...`) dispara onda de choque carmesim no piso atingindo coluna vizinha `OUTRO SERVIÇO / SESSÕES VIVAS`, apagando `USER 1/2/3 ATIVO ✓` para `SUMIU! ✖` | `1 ARQUIVO ALTERADO` → `FORA DO DIFF!` · `APAGANDO VIVAS!` · `USER 1–3 SUMIU! ✖` | Whoosh + choque grave + buzzer |
| 13,5–33,3s | Virada `/blast-radius` | 4–7 | No laboratório, painel `/blast-radius · IMPACTO` guia 3 etapas: fixa fato `SÓ APAGA EXPIRADAS!`, inspeciona `node_modules/cache.js` (`if (ttl <= 0) delete(k); // OOPS!`) e executa script que falha alto (`ASSERT FALHOU · EXIT 1!`) | `1. FATO DE SEGURANÇA` · `2. CÓDIGO REAL DA LIB` · `FALHOU: CHAVE VIVA!` · `RISCO!` | Stamp + cliques de teclado + alerta |
| 33,3–42,6s | Payoff | 8–9 | Correção aplicada; painel trava `RAIO MAPEADO ✓` (`ttl === 0 preservada = OK`), pedestal eleva `ESCUDO ✓` + selo `SEGURO ✓` sem oclusão pelos personagens | `RAIO MAPEADO ✓` · `MERGE SEGURO!` · `ESCUDO ✓` · `SEGURO ✓` | Stamp + chime de escudo |

## Look-Check obrigatório antes do render total
- [x] Anéis do radar e ondas no piso centrados no eixo sem sair da borda lateral em `1080×1920`.
- [x] Coluna `cache.ts` elevada e personagem reposicionado (`x = -1.32`) para deixar `PARECIA OK...` / `APAGANDO VIVAS!` e `FORA DO DIFF!` 100% legíveis sem oclusão.
- [x] Etiquetas do script executável (`FALHOU: CHAVE VIVA!`, `ASSERT FALHOU · EXIT 1!`) e pedestal `ESCUDO ✓` / `SEGURO ✓` nítidos abaixo do cabeçalho e acima dos personagens em `qa_sheet.jpg`.
