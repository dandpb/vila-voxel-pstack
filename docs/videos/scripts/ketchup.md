# ketchup — O que mudou enquanto você esteve fora

- **Skill:** `ketchup`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`43.40 s` · `4.12 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [ketchup.mp4](../../../public/videos/ketchup.mp4) · [ketchup-poster.jpg](../../../public/videos/ketchup-poster.jpg)
- **Duração medida:** `43.40 s` (109 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `ketchup · Resumo rápido e decisões pendentes`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /ketchup resume o que mudou desde a última mensagem em linguagem simples e destaca as decisões esperando você.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o dev mandou um PR, saiu por 40 minutos e voltou para um chat enorme com três PRs da mesma stack prontos ou um teste falhando, sem saber o que mudou nem o que precisa decidir primeiro.
- **Regra de ouro da skill (`skills.js`):** recolher tudo o que aconteceu desde a última mensagem do usuário (sem mexer no código), traduzir o que mudou em palavras simples sem hashes ou caminhos longos, e agrupar as decisões pendentes com risco claro e recomendação.
- **Limitação a respeitar (`parcial`):** cita `/visualize` do Cursor e consulta automática de estado de PR/CI do Cursor para montar o resumo; no MiniMax Code, funciona com base no contexto da conversa e do repositório local.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você saiu para o café e voltou com cinquenta mensagens acumuladas no chat.
2. Tem três pull requests esperando merge e um teste vermelho perdido na fila.
3. A skill ketchup atualiza você em trinta segundos, sem mexer no código.
4. Primeiro, recolhe tudo que aconteceu desde a sua última mensagem na conversa.
5. Depois traduz para linguagem humana, escondendo hashes gigantes e caminhos longos.
6. No fim, agrupa as decisões esperando sua resposta, já com risco e recomendação.
7. Lembre que no MiniMax Code não existe o visualize nem o painel de PR do Cursor.
8. Mesmo assim, o resumo local da sessão continua limpo e direto.
9. Voltou do café? Leia e decida na hora.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,5s | Gancho | 1 | Monitor na praça exibe `50 MENSAGENS!` (`VOLTOU DO CAFÉ AGORA...` · `3 PRs + 1 teste vermelho` · `O QUE DECIDIR PRIMEIRO?`) | `50 MENSAGENS!` · `3 PRs + 1 teste vermelho` | Pluck atento |
| 4,5–9,3s | Problema | 2 | No escritório, `CHAT ACUMULADO` e `PRS SEM ORDEM` viram alarme vermelho no frame 199 (`PERDIDO NO FIO! ✖` / `TRAVA O MERGE! ✖`) | `FILA GIGANTE DE MENSAGENS` → `DECISÃO TRAVADA! ✖` | Whoosh + batida grave + buzzer |
| 9,3–39,0s | Virada `/ketchup` | 3–8 | Na Casa de Explicação (`/ketchup`), exibe `SKILL /KETCHUP`, `1. RECOLHE SEM CODAR`, `2. LINGUAGEM HUMANA`, `3. DECISÕES + RECOMENDAÇÃO` e em `29,6s` o card âmbar `PARCIAL NO MCODE` (`✖ Sem /visualize nem painel PR Cursor`) | `1. RECOLHE SEM CODAR` · `2. LINGUAGEM HUMANA` · `3. DECISÕES + RECOMENDAÇÃO` · `PARCIAL NO MCODE` | Whoosh + stamps + key clicks |
| 39,0–43,4s | Payoff | 9 | No frame 1171 vira esmeralda `DECISÃO NA HORA ✓` com luz dourada e selo `PRONTO ✓` | `DECISÃO NA HORA ✓` · `ATUALIZADO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Telas `CHAT ACUMULADO` e `PRS SEM ORDEM` dimensionadas sem tampar títulos em `1080×1920`.
- [x] Cartões `3. DECISÕES + RECOMENDAÇÃO` e `PARCIAL NO MCODE` com margens laterais livres.
- [x] Selo final `DECISÃO NA HORA ✓` e totem `PRONTO ✓` nítidos sem colisão.
