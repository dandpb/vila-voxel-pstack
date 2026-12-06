# automate-me — Seu jeito de trabalhar virando skill

- **Skill:** `automate-me`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (117 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `automate-me · Do histórico à sua skill`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /automate-me minera hábitos repetidos em conversas antigas para gerar uma skill de modo pessoal, apontando que .cursor/skills fica fora do MiniMax Code.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o dev quer um modo pessoal com seu jeito de pedir, verificar e aprovar entregas, sem escrever manual gigante do zero nem transformar uma preferência dita uma única vez (como pedir tabelas num chat) em regra fixa.
- **Regra de ouro da skill (`skills.js`):** minerar transcripts em fatias, promover apenas padrões que aparecem em pelo menos duas fatias, fechar dúvidas por múltipla escolha, referenciar outras skills sem copiar texto e iterar o rascunho até soar como o usuário.
- **Limitação a respeitar (`parcial`):** depende de `AskQuestion` e `create-skill` do Cursor e grava em `.cursor/skills/` ou `~/.cursor/skills/`, caminhos que o MiniMax Code não lê nem registra.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você vive repetindo para a IA o mesmo jeito de pedir e validar código?
2. Escrever manual do zero cansa, e virar regra por um pedido isolado só atrapalha.
3. A skill automate me minera conversas antigas para transformar seu estilo numa skill de modo.
4. Primeiro, ela fatia o histórico e cruza os hábitos que se repetem de verdade.
5. Só o que aparece em duas fatias entra; preferência de uma única vez fica de fora.
6. Depois, fecha dúvidas por múltipla escolha e entrega um rascunho enxuto com a sua cara.
7. Lembre apenas que criar e gravar na pasta de skills do Cursor não roda no MiniMax Code.
8. Mesmo assim, você extrai seu padrão real sem inventar regra no chute.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Dev falando para um megafone repetindo o mesmo cartão `TESTE ANTES DE FECHAR` pela quinta vez | `REPETINDO TODO DIA?` | Eco de megafone |
| 4–12s | Problema | 2 | Pilha de papel em branco assusta o dev; balão isolado `"FAZ TABELA"` tenta pular para dentro do manual | `MANUAL GIGANTE OU RUÍDO` | Som de papel caindo + erro |
| 12–31s | Virada `/automate-me` | 3–7 | Esteira `/automate-me` divide 3 blocos de histórico (`FATIA 1`, `FATIA 2`, `FATIA 3`): padrão repetido em 2 fatias passa no filtro verde, pedido único cai na lixeira; card de múltipla escolha fecha rascunho e selo alerta `CURSOR ONLY: .cursor/skills` | `1. FATIA HISTÓRICO` · `2. SÓ O REPETIDO` · `3. RASCUNHO SEU` | Filtro mecânico + pop de aprovação |
| 31–38s | Payoff | 8 | Cartão enxuto `MEU MODO` brilha na mão do dev, pronto para adaptar ao projeto | `SEU ESTILO SEM CHUTE` | Ding limpo |

## Look-Check obrigatório antes do render total
- [ ] As 3 fatias de histórico e o filtro de 2 ocorrências devem ficar alinhados verticalmente sem encostar nas bordas laterais em `1080×1920`.
- [ ] O balão descartado `"FAZ TABELA"` não pode passar na frente do título principal do Ato 3.
- [ ] Aviso `CURSOR ONLY: .cursor/skills` legível e separado do card final `MEU MODO`.
