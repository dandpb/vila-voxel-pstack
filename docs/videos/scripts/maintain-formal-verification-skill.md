# maintain-formal-verification-skill — Modelo antigo vs. código novo

- **Skill:** `maintain-formal-verification-skill`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–38 s (119 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `maintain-formal-verification-skill · Realinhar prova formal`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /maintain-formal-verification-skill atualiza modelos formais após refatorações e distingue drift do modelo de bug real no código.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** a função de lease foi dividida e renomeada depois do último commit provado, e quando o modelo volta a rodar e falha ninguém sabe se o código quebrou a regra ou se o modelo ficou desatualizado.
- **Regra de ouro da skill (`skills.js`):** ler todos os commits desde o último checkpoint, atualizar o modelo a partir do código novo sem moldá-lo para passar, testar que a checagem ainda falha com uma quebra intencional e simular o contraexemplo passo a passo contra o código real.
- **Limitação a respeitar (`parcial`):** depende de verificadores externos (TLC com Java, mise ou toolchain Lean 4) fora do ambiente padrão do MiniMax Code.

## Texto falado (`script.txt` — 1 frase por linha)
1. O modelo formal que passou mês passado pode estar provando um código que já mudou.
2. Após uma refatoração, a função virou duas e o modelo nem ficou sabendo.
3. A skill maintain formal verification skill realinha a prova com o código de hoje.
4. Primeiro, lê os commits recentes e atualiza o modelo pela realidade, nunca para forçar verde.
5. Depois, quebra o código de propósito para confirmar que a checagem ainda apita erro.
6. Se falhar de verdade, simula o contraexemplo passo a passo contra o código real.
7. Assim você descobre se era modelo atrasado ou bug novo no commit.
8. Como exige ferramentas externas como TLC ou Lean quatro, rode com a toolchain instalada.
9. Prova atualizada evita falsa segurança depois da refatoração.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Selo `PROVADO` brilhando sobre um bloco fantasma transparente enquanto o bloco real ao lado mudou de forma | `MODELO VELHO!` | Brilho falso + som oco |
| 5–10s | Problema | 2 | Função `lease()` se parte em 2 caixas em outro arquivo; fio que ligava ao modelo fica solto no ar | `CÓDIGO MUDOU` | Estalo de fio solto |
| 10–31s | Virada `/maintain-formal-verification-skill` | 3–8 | Placa `/maintain-formal-verification-skill` puxa histórico de commits, reconstrói o modelo em cima das 2 caixas novas, faz teste de alarme e depois passa um contraexemplo passo a passo apontando `DRIFT` vs `BUG NO COMMIT`; ícone discreto lembra `TLC / Lean 4` externo | `1. LÊ COMMITS` · `2. TESTA ALARME` · `3. DRIFT OU BUG?` | Varredura + beep + seta dupla |
| 31–38s | Payoff | 9 | Veredito nítido na tela com o commit culpado ou selo verde sincronizado com o código atual | `MODELO SINCRONIZADO` | Clique firme |

## Look-Check obrigatório antes do render total
- [ ] Fio solto entre o modelo antigo e as duas funções novas visível com folga vertical entre topo e base.
- [ ] Bifurcação final `DRIFT DO MODELO` vs `BUG NO COMMIT` empilhada ou lado a lado compacto sem encostar nas bordas de `1080×1920`.
- [ ] Ícone de toolchain externa (`TLC / Lean 4`) legível sem disputar foco com o passo a passo do contraexemplo.
