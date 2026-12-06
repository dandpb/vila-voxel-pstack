# make-bot-ui — Botão local que acorda o bot sem vazar a chave

- **Skill:** `make-bot-ui`
- **Bairro:** Oficina de Código e Texto
- **Suporte no MiniMax Code:** `nao`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~34–38 s (112 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Bot dormindo com `Zzz` acima da mesa enquanto botão vermelho `ACORDAR BOT` pisca na tela | `ACORDAR BOT COM 1 CLIQUE` | Ronco cômico + bip |
| 4–12s | Problema | 2 | Chave dourada `SECRET` colocada no navegador vaza faíscas para vários monitores curiosos | `CHAVE NO NAVEGADOR VAZA!` | Sirene vermelha |
| 12–30s | Virada `/make-bot-ui` (conceito + limite) | 3–7 | Diagrama em 3 blocos verticais: `BOTÃO UI` → `SERVIDOR (CHAVE)` → `POST JSON -> 200 OK` acordando o bot via ponte `TAILSCALE`; em seguida carimbo âmbar/vermelho claro aparece na tela: `EXIGE CURSOR AUTOMATIONS · NÃO RODA NO MCODE` | `1. CHAVE NO SERVIDOR` · `2. POST + 200 OK` · `3. SÓ CURSOR AUTOMATIONS` | Clique de cofre + chime + carimbo de aviso |
| 30–37s | Payoff | 8 | Bot acorda em pé pronto para o plantão, com o selo `ARQUITETURA: OK · EXECUÇÃO: CURSOR` visível ao lado | `CONCEITO CLARO. LIMITE REAL.` | Acorde neutro limpo |

## Look-Check obrigatório antes do render total
- [ ] Diagrama vertical `BOTÃO UI` → `SERVIDOR (CHAVE)` → `BOT` espaçado com margem lateral folgada em `1080×1920`.
- [ ] Carimbo `EXIGE CURSOR AUTOMATIONS · NÃO RODA NO MCODE` grande, contrastado e sem sobrepor o bot acordando.
- [ ] Selo final `ARQUITETURA: OK · EXECUÇÃO: CURSOR` legível também em miniatura no totem da sala `make-bot-ui`.
