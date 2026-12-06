# teach — O módulo gigante em conversa clara

- **Skill:** `teach`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.8/10 · 2 rodadas)` (`43.23 s` · `4.31 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [teach.mp4](../../../public/videos/teach.mp4) · [teach-poster.jpg](../../../public/videos/teach-poster.jpg)
- **Duração medida:** `43.23 s` (114 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `teach · Diagrama simples e sem palestra`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /teach combina como e por que funciona para ensinar um subsistema em etapas visuais e conversa sob demanda.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** alguém novo no time precisa entender o retry de pagamento (ou revisar um PR de 800 linhas) antes de mexer no código, mas docs longos viram palestra com jargão e leitura linha a linha demora demais.
- **Regra de ouro da skill (`skills.js`):** combinar `how` e `why` numa explicação única, começar pela definição simples e pelo problema resolvido, desenhar o fluxo passo a passo em diagrama claro e entregar a menor resposta completa primeiro, deixando o aprofundamento sob demanda.

## Texto falado (`script.txt` — 1 frase por linha)
1. Precisa entender um módulo de pagamento gigante e ninguém tem tempo para palestra!
2. Textão cheio de jargão cansa rápido e esconde o que realmente importa.
3. Ler linha por linha também demora muito até você enxergar a ideia central.
4. A skill teach transforma a explicação do código numa conversa simples e visual.
5. Primeiro, ela junta o como funciona com o porquê da decisão histórica.
6. Depois, começa direto pelo problema que aquele módulo resolve na prática.
7. Aí desenha o fluxo em etapas: pedido entra, falha, tenta de novo e responde.
8. Ela entrega o essencial primeiro e pergunta onde você quer descer mais fundo.
9. Em poucos passos, você domina o fluxo inteiro sem se afogar em código!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,7s | Gancho | 1 | Monitor na praça exibe `MÓDULO DE PAGAMENTO` (`2.400 LINHAS!` · `Ninguém tem tempo p/ palestra` · `COMO ENTENDER RÁPIDO?`) | `MÓDULO DE PAGAMENTO` · `2.400 LINHAS!` · `COMO ENTENDER RÁPIDO?` | Pluck atento |
| 4,7–13,5s | Problema | 2–3 | No escritório, `TEXTÃO COM JARGÃO` e `LINHA POR LINHA` viram alarme vermelho no frame 325: `PERDIDO NOS DETALHES! ✖` / `TRAVADO NO CÓDIGO! ✖` (`DETALHE DEMAIS ✖`, `SEM MAPA MENTAL ✖`) | `EXPLICAR NO MODO ANTIGO` → `PERDIDO NOS DETALHES! ✖` · `TRAVADO NO CÓDIGO! ✖` | Whoosh + batida grave + buzzer |
| 13,5–33,5s | Virada `/teach` | 4–7 | Na Casa de Explicação (`/teach · ENSINO VISUAL`), `SKILL TEACH` apresenta `1. COMO + PORQUÊ JUNTOS`, `2. PROBLEMA NA PRÁTICA` e `3. FLUXO EM 4 ETAPAS` (`[1] Entra -> [2] Falha -> [3] Retry -> [4] Responde OK ✓`) com `type` no teclado e totem `ENSINO / HOW + WHY / VISUAL` → `4 ETAPAS / DIAGRAMA / PASSO A PASSO` | `SKILL TEACH` · `1. COMO + PORQUÊ JUNTOS` · `2. PROBLEMA NA PRÁTICA` · `3. FLUXO EM 4 ETAPAS` | Whoosh + stamps + key clicks |
| 33,5–43,2s | Payoff | 8–9 | No frame 1004 vira esmeralda `ESSENCIAL PRIMEIRO ✓` (`FLUXO DOMINADO ✓`) + totem `DOMINADO ✓ / ESSENCIAL / SOB DEMANDA`; no frame 1139 cai selo `PRONTO ✓` sobre o totem com os devs comemorando | `ESSENCIAL PRIMEIRO ✓` · `FLUXO DOMINADO ✓` · `DOMINADO ✓ / PRONTO ✓` | Stamp + chimes cristalinos |

## Look-Check obrigatório antes do render total
- [x] Paineis `TEXTÃO COM JARGÃO` e `LINHA POR LINHA` cabem em `1080×1920` sem sobrepor texto nem personagem durante o shake do alarme.
- [x] Etapas `[1] Entra -> [2] Falha -> [3] Retry -> [4] Responde OK ✓` e pergunta `Detalhar retry ou resposta?` bem centralizadas dentro das margens.
- [x] Personagens escalonados em profundidade e fontes `30px+` legíveis em `720×1280` e no totem da sala `teach`.
