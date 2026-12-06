# sharpen — Profundidade no lugar de escopo inflado

- **Skill:** `sharpen`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`43.57 s` · `4.18 MB` · `-14.6 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [sharpen.mp4](../../../public/videos/sharpen.mp4) · [sharpen-poster.jpg](../../../public/videos/sharpen-poster.jpg)
- **Duração medida:** `43.57 s` (116 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,4s | Gancho | 1 | Monitor na praça exibe `FRASE VAGA NO PEDIDO` (`“CRIA UPLOAD DE VÍDEO”` · `Sem contexto ou método` · `O QUE O AGENTE FAZ?`) | `FRASE VAGA NO PEDIDO` · `“CRIA UPLOAD DE VÍDEO”` | Pluck inquisitivo |
| 4,4–10,5s | Problema | 2 | No escritório, `PEDIDO RASO` e `BALÃO DE ABAS INÚTEIS` viram alarme vermelho no frame 215: `ESCOPO INFLADO NO CHUTE! ✖` / `ESTOUROU ESCOPO! ✖` | `SEM DIREÇÃO REAL` → `ESCOPO INFLADO NO CHUTE! ✖` | Whoosh + batida grave + buzzer |
| 10,5–38,6s | Virada `/sharpen` | 3–7 | Na Torre do Modo (`/sharpen · MODO`), exibe `SKILL SHARPEN`, `1. OLHAR DE ESPECIALISTA`, `2. DADOS MAIS CRUS` (`Logs de upload · Contratos · Tickets`), `3. MÉTODO E PROVA` e vira esmeralda `PROMPT AFIADO ✓` no frame 996 | `SKILL SHARPEN` · `1. OLHAR DE ESPECIALISTA` · `2. DADOS MAIS CRUS` · `3. MÉTODO E PROVA` · `PROMPT AFIADO ✓` | Whoosh + key clicks + chimes |
| 38,6–43,6s | Payoff | 8 | No frame 1157 luz dourada + `RESULTADO MEDIDO ✓` + totem `AFIADO / MEDIDO ✓` e selo `PRONTO ✓` | `PROMPT AFIADO ✓` · `RESULTADO MEDIDO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Colunas do Ato 2 e títulos de etapa contidos com margem segura nas bordas de `1080×1920`.
- [x] Itens `1. OLHAR DE ESPECIALISTA`, `2. DADOS MAIS CRUS` e `3. MÉTODO E PROVA` espaçados sem colidir com o totem nem com o ator.
- [x] Cartão final `PROMPT AFIADO ✓` / `RESULTADO MEDIDO ✓` com alto contraste e leitura imediata no totem da sala `sharpen`.
