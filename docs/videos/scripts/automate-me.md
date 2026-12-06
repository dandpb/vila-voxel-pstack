# automate-me — Seu jeito de trabalhar virando skill

- **Skill:** `automate-me`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`41.30 s` · `3.91 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [automate-me.mp4](../../../public/videos/automate-me.mp4) · [automate-me-poster.jpg](../../../public/videos/automate-me-poster.jpg)
- **Duração medida:** `41.30 s` (117 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,9s | Gancho | 1 | Monitor na praça exibe `REPETINDO TODO DIA?` (`MESMO JEITO DE PEDIR` · `Testa antes de fechar!` · `VIRA SUA SKILL!`) | `REPETINDO TODO DIA?` · `VIRA SUA SKILL!` | Pluck curioso |
| 4,9–10,2s | Problema | 2 | No escritório, `MANUAL GIGANTE` e `PEDIDO ISOLADO` viram alarme vermelho no frame 220: `REGRA ERRADA! ✖` / `BAGUNÇOU O MODO! ✖` | `MANUAL DO ZERO OU RUÍDO` → `REGRA ERRADA! ✖` | Whoosh + batida grave + buzzer |
| 10,2–36,3s | Virada `/automate-me` | 3–7 | Na Torre do Modo (`/automate-me · MODO`), exibe `SKILL AUTOMATE-ME`, `1. FATIA O HISTÓRICO`, `2. SÓ O QUE SE REPETE` (`>= 2 fatias -> ENTRA ✓`) e `3. RASCUNHO ENXUTO`, com totem `PARCIAL / SÓ LOCAL / SEM PASTA` | `SKILL AUTOMATE-ME` · `1. FATIA O HISTÓRICO` · `2. SÓ O QUE SE REPETE` · `3. RASCUNHO ENXUTO` | Whoosh + key clicks + stamps |
| 36,3–41,3s | Payoff | 8 | No frame 1089 vira esmeralda `PADRÃO EXTRAÍDO ✓` (`✖ MCode: sem .cursor/skills` · `SEM REGRA NO CHUTE ✓`) + selo `PRONTO ✓` | `PADRÃO EXTRAÍDO ✓` · `SEM REGRA NO CHUTE ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Painéis `1. FATIA O HISTÓRICO` e `2. SÓ O QUE SE REPETE` alinhados sem cortar caracteres nas bordas de `1080×1920`.
- [x] Transição limpa do alarme vermelho no Ato 2 sem sobreposição dos personagens no card `3. RASCUNHO ENXUTO`.
- [x] Aviso de limite `✖ MCode: sem .cursor/skills` e card final `PADRÃO EXTRAÍDO ✓` nítidos em `720×1280` e no totem.
