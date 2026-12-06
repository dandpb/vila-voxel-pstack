# bro — Fala português claro, sem jargão

- **Skill:** `bro`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`44.13 s` · `4.32 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [bro.mp4](../../../public/videos/bro.mp4) · [bro-poster.jpg](../../../public/videos/bro-poster.jpg)
- **Duração medida:** `44.13 s` (118 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `bro · Traduz jargão para língua humana`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /bro reescreve apenas a última mensagem do agente em palavras simples do dia a dia, sem inventar informação nova.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** a última mensagem do agente veio cheia de jargão técnico como `refactored the retry middleware to be idempotent on partial writes` ou um erro criptográfico de tipos do TypeScript, e quem lê só quer saber o que mudou de verdade e o que precisa fazer.
- **Regra de ouro da skill (`skills.js`):** pegar somente a última mensagem da conversa (sem puxar histórico anterior nem mexer em código), trocar jargão por palavras simples e manter exatamente o mesmo sentido sem acrescentar dados novos.

## Texto falado (`script.txt` — 1 frase por linha)
1. O agente soltou uma resposta bonita, mas parece escrita em código cifrado: middleware idempotente em escritas parciais.
2. Você só queria saber o que mudou no pull request ou qual campo quebrou no build, sem fazer pós em jargão.
3. A skill bro resolve isso na hora com um comando curto.
4. Ela pega apenas a última mensagem da conversa, sem vasculhar o histórico antigo nem editar nenhum arquivo.
5. Primeiro, limpa os termos técnicos pesados e símbolos de tipo que ninguém entende de primeira.
6. Depois, reescreve tudo em português direto, contando quem faz o quê no dia a dia.
7. O sentido continua idêntico, sem inventar detalhe nem esconder o que precisa de ação.
8. Mensagem complicada virou frase clara em dois segundos.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–7,2s | Gancho | 1 | Monitor na praça exibe `QUE LÍNGUA É ESSA?` (`MIDDLEWARE IDEMPOTENTE...` · `Em escritas parciais no PR` · `QUE CAMPO QUEBROU NO BUILD?`) | `QUE LÍNGUA É ESSA?` · `MIDDLEWARE IDEMPOTENTE...` | Pluck atento |
| 7,2–13,5s | Problema | 2 | No escritório, `SÓ QUERIA ENTENDER` e `BLOCO CIFRADO` viram alarme vermelho no frame 302 (`BLOQUEOU O TIME! ✖` / `SÓ RUÍDO! ✖`) | `RESPOSTA EM JARGÃO PURO` → `NINGUÉM ENTENDE! ✖` | Whoosh + batida grave + buzzer |
| 13,5–34,5s | Virada `/bro` | 3–6 | Na Casa de Explicação e Contexto (`/bro`), exibe `SKILL /BRO`, `1. SÓ ÚLTIMA MENSAGEM`, `2. LIMPA O JARGÃO` (`Se falhar no meio, não cobra 2x ✓`) e `3. PORTUGUÊS DIRETO` | `1. SÓ ÚLTIMA MENSAGEM` · `2. LIMPA O JARGÃO` · `3. PORTUGUÊS DIRETO` | Whoosh + stamps + key clicks |
| 34,5–44,1s | Payoff | 7–8 | No frame 1034 vira esmeralda `PORTUGUÊS CLARO ✓`; no frame 1195 entra luz dourada e selo `PRONTO ✓` | `PORTUGUÊS CLARO ✓` · `CLAREZA IMEDIATA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Telas `SÓ QUERIA ENTENDER` e `BLOCO CIFRADO` alinhadas com zero sobreposição no frame 302.
- [x] Cartões `1. SÓ ÚLTIMA MENSAGEM`, `2. LIMPA O JARGÃO` e `3. PORTUGUÊS DIRETO` sem corte de margem em `1080×1920`.
- [x] Painel final `PORTUGUÊS CLARO ✓` e totem `FILTRO` → `TRADUZ` → `SENTIDO` → `PRONTO ✓` legíveis na miniatura.
