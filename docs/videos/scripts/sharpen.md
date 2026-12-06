# sharpen — Profundidade no lugar de escopo inflado

- **Skill:** `sharpen`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–38 s (116 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `sharpen · Afia o pedido sem inflar`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /sharpen transforma pedidos vagos em prompts profundos apoiados em dados crus e experimentos medidos.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um pedido vago como *"criar endpoint de upload de vídeo"* ou *"refatorar o checkout"* leva o agente a inflar o escopo ou chutar código sem olhar logs de upload, contratos de API, eventos de analytics ou tickets de suporte.
- **Regra de ouro da skill (`skills.js`):** não aumentar o tamanho da tarefa, mas aprofundá-la — dizer o que um profissional faria, apontar o material mais cru do repo, definir o método (como mapear estados ou prototipar) e exigir evidência verificável por quem não escreveu o código.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você pede para criar um upload de vídeo ou refatorar o checkout numa frase vaga.
2. Sem direção, a IA infla o escopo ou sai codando sem olhar o terreno real.
3. A skill sharpen não aumenta a tarefa: ela aprofunda o foco e reescreve seu prompt.
4. Primeiro, revela o que um especialista faria ali e que você ainda não pediu.
5. Depois, aponta o material mais cru para investigar, como logs de upload, contratos ou tickets de suporte.
6. Por fim, exige método e prova clara, como mapear estados ou validar com um protótipo medido.
7. Você mantém a decisão de produto, mas o agente agora decide a técnica com evidência.
8. Pedido raso gera chute; prompt afiado entrega resultado medido.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Cartão flutuante minúsculo `"FAZ UPLOAD DE VÍDEO"` paira solitário sobre mesa gigante vazia | `PEDIDO VAGO` | Pop oco |
| 4–12s | Problema | 2 | Pedido vira balão gigante cheio de abas inúteis (`DASHBOARD`, `FILA`, `PLAYER`) prestes a estourar | `ESCOPO INFLADO` | Balão enchendo + estalo |
| 12–30s | Virada `/sharpen` | 3–6 | Lâmina `/sharpen` desincha o balão e foca um feixe de luz para baixo em 3 camadas: `LOGS + TICKETS`, `MÁQUINA DE ESTADOS`, `PROTÓTIPO MEDIDO`; reescreve o cartão do prompt | `1. DADOS CRUS` · `2. MÉTODO REAL` · `3. PROVA EXTERNA` | Som de amolar + foco óptico |
| 30–37s | Payoff | 7–8 | Prompt afiado gera gráfico limpo com recomendação medida e botão `VOCÊ DECIDE` | `PROFUNDO, NÃO MAIOR` | Chime cristalino |

## Look-Check obrigatório antes do render total
- [ ] Balão inflado do Ato 2 contido no terço central para não cortar palavras laterais em `1080×1920`.
- [ ] As 3 camadas verticais (`LOGS + TICKETS`, `MÁQUINA DE ESTADOS`, `PROTÓTIPO MEDIDO`) espaçadas para não colidir com o texto de etapa.
- [ ] Cartão final `PROFUNDO, NÃO MAIOR` com alto contraste e leitura imediata no totem da sala `sharpen`.
