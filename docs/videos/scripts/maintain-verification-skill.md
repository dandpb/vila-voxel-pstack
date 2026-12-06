# maintain-verification-skill — Quando o app mudou e o roteiro ficou velho

- **Skill:** `maintain-verification-skill`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.5/10 · 1 rodada)` (`43.13 s` · `4.10 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [maintain-verification-skill.mp4](../../../public/videos/maintain-verification-skill.mp4) · [maintain-verification-skill-poster.jpg](../../../public/videos/maintain-verification-skill-poster.jpg)
- **Duração medida:** `43.13 s` (124 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `maintain-verification-skill · Auditoria de verificação`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /maintain-verification-skill separa erro de documentação, falha no harness e bug real sem esconder defeitos.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** após um redesign na tela de cobrança, o mapa de features ainda cita um botão Copiar que não existe mais, e a suíte precisa exercitar todas as features ao vivo sem destruir a evidência no cleanup.
- **Regra de ouro da skill (`skills.js`):** auditar cada feature lendo o código atual, classificar problemas em drift de doc, buraco no harness ou defeito de produto (sem maquiar bug dentro da doc), rodar o doctor e exercitar todas as features deixando cobertura honesta.
- **Limitação a respeitar (`parcial`):** procura a skill de verificação em `.cursor/skills/verify-*/`, caminho que o MiniMax Code não cria nem lê automaticamente.

## Texto falado (`script.txt` — 1 frase por linha)
1. A tela de cobrança mudou, mas o roteiro ainda procura um botão Copiar que sumiu.
2. Quando o teste falha assim, ninguém sabe se o app quebrou ou se o guia envelheceu.
3. A skill maintain verification skill audita o mapa de features lendo o código atual.
4. Ela separa cada achado em três caixas: doc velha, furo no roteiro ou defeito real.
5. Atualiza o que mudou de lugar e registra o bug sem esconder na documentação.
6. Depois, roda o doctor e exercita cada feature ao vivo, conferindo a evidência salva.
7. Limpa os rastros sem apagar a prova e fecha com cobertura honesta.
8. No MiniMax Code, aponte o arquivo na mão, pois ponto cursor skills não lê sozinho.
9. Roteiro vivo acompanha o código e não esconde bugs.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,7s | Gancho | 1 | Monitor na praça exibe `CADÊ O BOTÃO?` (`TELA DE COBRANÇA MUDOU` · `Roteiro busca botão Copiar` · `APP QUEBROU OU DOC VELHA?`) | `CADÊ O BOTÃO?` · `TELA DE COBRANÇA MUDOU` | Pluck atento |
| 4,7–9,6s | Problema | 2 | No escritório, `ROTEIRO ENVELHECIDO` e `CAUSAS MISTURADAS` viram alarme vermelho no frame 207 (`COBERTURA CEGA! ✖` / `MAQUIA DEFEITO! ✖`) | `DOC? HARNESS? BUG REAL?` → `FALHA MISTERIOSA! ✖` | Whoosh + batida grave + buzzer |
| 9,6–39,1s | Virada `/maintain-verification-skill` | 3–8 | No Laboratório (`/maintain-verification-skill`), exibe `MAINTAIN-VERIFICATION`, `1. SEPARA EM 3 CAIXAS`, `2. DOCTOR + TESTE AO VIVO`, `3. LIMPA SEM APAGAR` e em `33,5s` o card âmbar `PARCIAL NO MCODE` (`✖ .cursor/skills não lê sozinho`) | `1. SEPARA EM 3 CAIXAS` · `2. DOCTOR + TESTE AO VIVO` · `3. LIMPA SEM APAGAR` · `PARCIAL NO MCODE` | Whoosh + stamps + key clicks |
| 39,1–43,1s | Payoff | 9 | No frame 1172 vira esmeralda `ROTEIRO VIVO ✓` com luz dourada e selo `PRONTO ✓` | `ROTEIRO VIVO ✓` · `COBERTURA HONESTA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Telas `ROTEIRO ENVELHECIDO` e `CAUSAS MISTURADAS` alinhadas com zero sobreposição no impacto do frame 207.
- [x] Aviso `PARCIAL NO MCODE` e as 3 etapas de triagem legíveis sem encostar nas bordas de `1080×1920`.
- [x] Totem `TRIAGEM` → `AO VIVO` → `PARCIAL` → `PRONTO ✓` legível mesmo em miniatura.
