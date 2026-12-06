# interrogate — Fogo cruzado contra o cache de token

- **Skill:** `interrogate`
- **Bairro:** Ponte do Paralelismo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.8/10 · 2 rodadas)` (`44.90 s` · `4.47 MB` · `-14.6 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [interrogate.mp4](../../../public/videos/interrogate.mp4) · [interrogate-poster.jpg](../../../public/videos/interrogate-poster.jpg)
- **Duração medida:** `44.90 s` (118 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`, fallback `inté-rrogueite` / `uórk-tri` / `MiniMáx Côude` em `gen_tts.py`)
- **Título no catálogo (`videos.js`):** `interrogate · Stress test com prova real`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /interrogate coloca adversários para tentar quebrar uma mudança e só aceita falhas reproduzidas com comando real.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um PR adiciona cache de token e o time quer achar pontos de quebra antes do merge, sem aceitar elogio vazio nem defeito hipotético sem evidência.
- **Regra de ouro da skill (`skills.js`):** fixar a intenção do PR em uma frase no escopo do diff, mandar adversários atacarem com repros reais (teste falhando ou saída de comando) e descartar qualquer achado que não reproduza na reexecução — aceitando "zero achados" quando nada quebra.
- **Limitação a respeitar (`parcial`):** depende de `subagent_type generalPurpose`, `git worktree` e painel de revisores em `~/.cursor/rules`; no MiniMax Code não existem worktrees automáticos nem painel de modelos do Cursor, mas a exigência de reprodução comprovada permanece.

## Texto falado (`script.txt` — 1 frase por linha)
1. Esse cache de token parece ótimo, mas aguenta ataque antes do merge?
2. Revisão comum ou passa pano no código ou inventa defeito teórico sem prova.
3. Aí o bug real vai para produção enquanto o time debate detalhe inútil.
4. A skill interrogate manda adversários tentarem quebrar a sua mudança.
5. Primeiro, resume em uma frase o objetivo do diff e trava o escopo.
6. Depois, cada atacante roda um comando ou teste real tentando derrubar o código.
7. Sem worktree nem painel do Cursor no MiniMax Code, a regra da prova continua firme.
8. Se a falha não se repetir na execução, sai fora, e sem bug real volta zero achados.
9. Menos palpite no escuro, só defeito comprovado antes de aprovar o código!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,5s | Gancho | 1 | Monitor na praça exibe `TOKEN CACHE` com alerta `AGUENTA ATAQUE?` e `TESTAR ANTES DO MERGE!` | `TOKEN CACHE` · `AGUENTA ATAQUE?` · `PR #184 · AuthCache` | Pluck tenso |
| 4,5–13,8s | Problema | 2–3 | À esquerda, `LGTM CEGO` (`OLHO FECHADO...` → `PASSOU PANO! ✖`); à direita, `PALPITE TEÓRICO` explode em `ERRO EM PROD! ✖` no frame 335 | `REVISÃO SEM PROVA` → `BUG VAI PRA PRODUÇÃO!` · `TOKEN VAZOU ✖` | Whoosh + batida grave + buzzer |
| 13,8–33,8s | Virada `/interrogate` | 4–8 | Na Ponte (`/interrogate · PROVA REAL`), `1. TRAVA A INTENÇÃO`, atacantes digitam (`type`) e rodam `2. ATAQUE COM REPRO` (`$ npm test token-revoke → FAIL`), e exibe limite `parcial` (`✖ Sem worktree automático`, `✓ EXIGÊNCIA DE PROVA FIRME!`) | `SKILL INTERROGATE` · `1. TRAVA A INTENÇÃO` · `2. ATAQUE COM REPRO` · `3. MODO LOCAL (MCODE)` · `PARCIAL / SÓ LOCAL` | Whoosh + stamp + key clicks + stamp |
| 33,8–44,9s | Payoff | 9 | No frame 1016, luz clara + painel verde `SÓ BUG COMPROVADO ✓` + pedestal `PROVADO / REPRO ✓` viram em uníssono; no frame 1194 cai selo `PRONTO ✓` | `SÓ BUG COMPROVADO ✓` · `ZERO PALPITE NO ESCURO!` · `PROVADO / REPRO ✓` · `PRONTO ✓` | Stamp + chime cristalino |

## Look-Check obrigatório antes do render total
- [x] Colunas `LGTM CEGO` / `PALPITE TEÓRICO` e devs escalonados em `Z` (`0.72` / `1.02`) cabem com folga em `1080×1920` sem colidir nem cobrir texto.
- [x] Efeitos `fxBurst` posicionados fora do letreiro e do pedestal (`[30.72, 1.35]` e `[33.52, 3.68]`).
- [x] Terminal `FAIL: token revogado ainda loga!`, pedestal `32px+` e selo `SÓ BUG COMPROVADO ✓` nítidos em `720×1280` e no totem da sala `interrogate`.
