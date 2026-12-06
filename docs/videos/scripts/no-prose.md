# no-prose — Regra solta vira lint, o resto sai do arquivo

- **Skill:** `no-prose`
- **Bairro:** Oficina de Código e Texto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~36–40 s (122 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `no-prose · Troca prosa por trava`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /no-prose converte instruções repetidas de AGENTS.md em lint real e poda texto sem efeito, apontando limites de pastas do Cursor e judge cego.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o `AGENTS.md` repete dez vezes para nunca gravar direto no banco, mas os agentes continuam ignorando; além disso, sobram frases de política sem prova real de impacto.
- **Regra de ouro da skill (`skills.js`):** classificar cada instrução entre código, regra mecânica ou julgamento humano; converter o que é mecânico em lint testado até falhar; apagar a prosa redundante; testar frases restantes por comparação controlada entre texto completo e versão mínima.
- **Limitação a respeitar (`parcial`):** no MiniMax Code a poda vale para `AGENTS.md` e `CLAUDE.md`, mas não varre `.cursor/rules/**` nem `.cursor/skills/**` e não executa a ablação cega final por falta de judge de outro modelo.

## Texto falado (`script.txt` — 1 frase por linha)
1. O manual do agente já repete dez vezes para não gravar direto no banco, e ele ignora.
2. Encher o arquivo de prosa só gasta contexto sem garantir comportamento nenhum.
3. A skill no prose audita esses textos, troca regra solta por código e apaga o resto.
4. Primeiro, separa cada frase entre código, regra mecânica e julgamento humano.
5. Tudo que for mecânico vira lint que falha de verdade, e o parágrafo repetido sai do arquivo.
6. Para as políticas restantes, ela compara o texto cheio contra o mínimo numa tarefa real do projeto.
7. No MiniMax Code você enxuga arquivos como AGENTS e CLAUDE, mas sem pastas do Cursor nem juiz cego de outro modelo.
8. Menos texto ignorado e mais regra que a própria máquina garante.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Mural `AGENTS.md` com 10 carimbos `"NÃO GRAVE NO BANCO"` enquanto bot grava direto no cilindro do banco | `10X NO MANUAL E IGNOROU` | Alarme + erro |
| 4–12s | Problema | 2 | Barra de contexto enche com pergaminhos de texto pesado empurrando o código para fora da mesa | `PROSA GASTA CONTEXTO` | Som de peso + rangido |
| 12–31s | Virada `/no-prose` | 3–7 | Tesoura `/no-prose` separa blocos em `MECÂNICO` → vira bloco de `LINT` vermelho que barra o bot na hora; compara `TEXTO CHEIO` vs `MÍNIMO` em tarefa real; selo lateral indica `SEM .cursor/rules · SEM JUDGE` | `1. CLASSIFICA` · `2. VIRA LINT` · `3. PODA O RESTO` | Corte seco + trava de lint |
| 31–39s | Payoff | 8 | Pergaminho gigante encolhe para um cartão fino de 3 frases ao lado do lint ativo | `MENOS PROSA. MAIS TRAVA.` | Ding verde |

## Look-Check obrigatório antes do render total
- [ ] Cilindro do banco e mural `AGENTS.md` posicionados em profundidade (`Z`) para não espremer as laterais em `1080×1920`.
- [ ] Comparativo `TEXTO CHEIO` vs `MÍNIMO` e selo de limite (`SEM .cursor/rules · SEM JUDGE`) com espaço vertical claro entre eles.
- [ ] Cartão fino final e ícone de `LINT` legíveis também no totem da sala `no-prose`.
