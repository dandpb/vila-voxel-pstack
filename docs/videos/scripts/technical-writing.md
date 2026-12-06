# technical-writing — README e PR que se leem em um minuto

- **Skill:** `technical-writing`
- **Bairro:** Oficina de Código e Texto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–38 s (115 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `technical-writing · Clareza em docs e PRs`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /technical-writing separa tutorial, referência e explicação no README e transforma descrições de PR gigantes em briefings diretos.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um README mistura instalação, referência de flags e história do projeto na mesma página; enquanto uma descrição de PR cola 300 linhas de log de build, lista de SHAs e tabela de métricas.
- **Regra de ouro da skill (`skills.js`):** aplicar quatro camadas de estilo para separar documentos por modo (tutorial, referência seca, explicação), escrever links que anunciam o destino e estruturar PRs como briefings curtos com link para o CI e evidência clara.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você abre o README e vê instalação, flags e história do projeto tudo misturado.
2. E no PR, trezentas linhas de log colado escondem o que realmente mudou.
3. A skill technical writing organiza docs, RFCs e PRs com quatro camadas de estilo.
4. Primeiro, separa cada texto por função: tutorial para praticar, referência seca e explicação direta.
5. Cada link avisa para onde leva, evitando que o leitor atravesse a história inteira.
6. Na descrição do PR, transforma o paredão num briefing curto: o que muda, por quê e a evidência.
7. Logs gigantes e listas de hashes saem do corpo e viram um link para o CI.
8. Quem revisa lê em um minuto, e quem consulta acha na hora.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Dev tenta ler livro `README` com páginas de tutorial, flags e novela caindo em cascata | `TUDO MISTURADO` | Folhas voando |
| 4–12s | Problema | 2 | Revisor é soterrado por rolo infinito de `300 LINHAS DE LOG` + hashes `SHA` dentro do PR | `LOG GIGANTE NO PR` | Rolo caindo + suspiro |
| 12–30s | Virada `/technical-writing` | 3–7 | Organizador `/technical-writing` divide o README em 3 pastas coloridas (`TUTORIAL`, `REFERÊNCIA`, `POR QUÊ`) com placas de link; depois comprime o rolo do PR num cartão de 3 linhas + botão `LINK DO CI` | `1. SEPARA MODOS` · `2. LINK COM DESTINO` · `3. BRIEFING NO PR` | Zíper limpo + snap de pasta |
| 30–37s | Payoff | 8 | Cronômetro marca `00:45`; revisor lê o briefing inteiro com um aceno verde | `PR LIDO EM 1 MIN` | Ding de relógio |

## Look-Check obrigatório antes do render total
- [ ] As 3 pastas (`TUTORIAL`, `REFERÊNCIA`, `POR QUÊ`) empilhadas ou em triângulo compacto dentro das margens seguras de `1080×1920`.
- [ ] Rolo de `300 LINHAS DE LOG` no Ato 2 não deve cobrir o rosto do revisor nem cortar o texto superior.
- [ ] Cartão final de 3 linhas do PR legível em miniatura no totem da sala `technical-writing`.
