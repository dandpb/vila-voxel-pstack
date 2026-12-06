# recall — Onde foi que eu parei mesmo?

- **Skill:** `recall`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`42.63 s` · `3.99 MB` · `-14.6 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [recall.mp4](../../../public/videos/recall.mp4) · [recall-poster.jpg](../../../public/videos/recall-poster.jpg)
- **Duração medida:** `42.63 s` (116 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `recall · Retome o fio do trabalho`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /recall reconstrói o estado recente de um tópico com threads e próximo passo, apontando a limitação dos transcritos do Cursor.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o dev volta depois de dois dias sem lembrar em qual branch parou no checkout, ou descobre que a correção da busca lenta já foi aplicada e revertida antes sem que ninguém percebesse.
- **Regra de ouro da skill (`skills.js`):** travar janela, tópico e projeto; cruzar histórico de sessões com PRs, tickets e registros; montar uma cápsula curta com status de cada thread (incluindo correções revertidas) e fechar com o próximo passo mais útil em uma frase concreta.
- **Limitação a respeitar (`parcial`):** lê transcritos de sessões anteriores em `~/.cursor/projects/<slug>/agent-transcripts/`, caminho que o MiniMax Code não utiliza.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você volta depois de dois dias e não lembra em qual branch parou o checkout.
2. Pior é corrigir um bug sem saber que ele já foi revertido antes.
3. A skill recall remonta seu contexto recente para você voltar no ritmo em um minuto.
4. Primeiro, trava o filtro: só este projeto, o assunto certo e os últimos dias.
5. Depois cruza sessões, pull requests e tickets, marcando o que já voltou duas vezes.
6. No fim, entrega uma cápsula curta com o estado atual e o próximo passo.
7. No MiniMax Code, a pasta de transcritos do Cursor não existe.
8. Então por aqui o resgate usa o git, pull requests e registros locais.
9. Memória recuperada evita repetir o mesmo patch.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,2s | Gancho | 1 | Monitor na praça exibe `ONDE EU PAREI?` (`2 DIAS LONGE DO REPO` · `4 branches abertas no editor` · `E SE JÁ REVERTERAM ISSO?`) | `ONDE EU PAREI?` · `2 DIAS LONGE DO REPO` | Pluck atento |
| 4,2–8,3s | Problema | 2 | No escritório, `MEMÓRIA PERDIDA` e `HISTÓRICO SOLTO` viram alarme vermelho no frame 179 (`RETRABALHO DUPLO! ✖` / `TEMPO PERDIDO! ✖`) | `RETOMADA NO ESCURO` → `REPETE O PATCH! ✖` | Whoosh + batida grave + buzzer |
| 8,3–38,8s | Virada `/recall` | 3–8 | Na Casa de Explicação (`/recall`), exibe `SKILL /RECALL`, `1. TRAVA O FILTRO`, `2. CRUZA TODAS AS PISTAS`, `3. CÁPSULA + PRÓXIMO PASSO` e em `29,5s` o card âmbar `PARCIAL NO MCODE` (`✖ Sem ~/.cursor/projects/<slug>/agent-transcripts/`) | `1. TRAVA O FILTRO` · `2. CRUZA TODAS AS PISTAS` · `3. CÁPSULA + PRÓXIMO PASSO` · `PARCIAL NO MCODE` | Whoosh + stamps + key clicks |
| 38,8–42,6s | Payoff | 9 | No frame 1165 vira esmeralda `RITMO RETOMADO ✓` com luz dourada e selo `PRONTO ✓` | `RITMO RETOMADO ✓` · `VOLTA EM 1 MIN ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Telas `MEMÓRIA PERDIDA` e `HISTÓRICO SOLTO` alinhadas com zero sobreposição no frame 179.
- [x] Card `PARCIAL NO MCODE` (`~/.cursor/projects/<slug>/agent-transcripts/`) discreto e legível sem cortar em `1080×1920`.
- [x] Painel final `RITMO RETOMADO ✓` e totem `PRONTO ✓` nítidos na miniatura.
