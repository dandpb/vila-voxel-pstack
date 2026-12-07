# make-bot-ui — Botão local que acorda o bot sem vazar a chave

- **Skill:** `make-bot-ui`
- **Bairro:** Oficina de Código e Texto
- **Suporte no MiniMax Code:** `nao`
- **Status:** `[✅] Publicado (9.7/10 · 1 rodada)` (`40.93 s` · `3.94 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [make-bot-ui.mp4](../../../public/videos/make-bot-ui.mp4) · [make-bot-ui-poster.jpg](../../../public/videos/make-bot-ui-poster.jpg)
- **Duração medida:** `40.93 s` (112 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `make-bot-ui · Página segura para webhook (Cursor)`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) explicando o conceito de página local com servidor seguro para acordar um bot por webhook, deixando claro que a skill exige Cursor Automations e não roda no MiniMax Code.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um time precisa de um botão numa página local na rede do escritório ou Tailscale para acordar o bot de plantão via webhook, mas sem expor a chave secreta no navegador nem no histórico do chat.
- **Regra de ouro da skill (`skills.js`):** servir uma UI simples conectada a um servidor local que guarda a credencial no backend, dispara o `POST` em JSON para o webhook, confirma resposta `HTTP 200` com payload inofensivo e só então publica o endereço no Tailscale (`0.0.0.0`).
- **Limitação a respeitar (`nao`):** **não roda no MiniMax Code** — a skill depende nativamente de **Cursor Automations** (`update_state` routine, `api2.cursor.sh/automations/webhook`, `SendToUser secret-request`, painel de Routines e `Cmd+Shift+I`). O curta ensina a arquitetura conceitual do servidor + segredo protegido, deixando transparente que a execução da skill exige o Cursor.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você quer uma página local com um botão para acordar seu bot de plantão.
2. Mas colar a chave do webhook no navegador vaza o segredo na hora.
3. A skill make bot ui mostra como montar esse painel do jeito seguro.
4. Primeiro, um servidor local guarda a chave protegida longe do navegador e do chat.
5. Quando o botão é clicado, esse servidor dispara o POST em JSON e confirma o retorno duzentos.
6. Depois, publica o painel na rede local via Tailscale para o time usar.
7. Importante: essa skill depende do Cursor Automations e não roda no MiniMax Code.
8. Você entende a arquitetura de webhook seguro aqui, mas a automação nativa exige o Cursor.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,2s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"BOTÃO NA REDE LOCAL"` · `"Sem vazar o segredo!"`) | `ACORDAR BOT COM 1 CLIQUE` · `ONDE FICA A CHAVE?` | Pluck atento |
| 4,2–8,6s | Problema | 2 | No escritório (`stage2`), `devB` diante dos painéis `VAZAMENTO DIRETO` (`leftScreen`) e `RISCO NA REDE` (`rightScreen`); no frame `185`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `CHAVE NO NAVEGADOR` → `SEGREDO EXPOSTO! ✖` (`CHAVE VAZADA! ✖` / `SEGREDO ROUBADO! ✖`) | Whoosh + batida grave + buzzer |
| 8,6–34,7s | Virada `/make-bot-ui · SÓ CURSOR` (conceito + limite) | 3–7 | Na Oficina de Código e Texto (`/make-bot-ui · SÓ CURSOR`), `mainScreen` + `statusScreen` percorrem `SKILL /MAKE-BOT-UI`, `1. CHAVE NO SERVIDOR`, `2. POST + RETORNO 200`, `3. PUBLICA VIA TAILSCALE` e no bloco `step6` exibem alerta vermelho/âmbar `NÃO RODA NO MCODE ✖` (`EXIGE CURSOR AUTOMATIONS`) | `1. CHAVE NO SERVIDOR` · `2. POST + RETORNO 200` · `3. PUBLICA VIA TAILSCALE` → `NÃO RODA NO MCODE ✖` (`EXIGE CURSOR AUTOMATIONS`) | Whoosh + stamps + key clicks |
| 34,7–40.93s | Payoff | 8 | No frame `1040` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `ARQUITETURA SEGURA · CURSOR` | `CONCEITO CLARO ✓` · `ARQUITETURA SEGURA · CURSOR` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/make-bot-ui · SÓ CURSOR` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Painel vermelho/âmbar `NÃO RODA NO MCODE ✖` (`✖ Usa Cursor Automations + secret-request` · `EXIGE CURSOR AUTOMATIONS`) grande, contrastado e legível antes do fechamento em esmeralda.
- [x] Palco `Oficina de Código e Texto` (`#8f7bd9`), pedestal `statusScreen`, painel final `CONCEITO CLARO ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
