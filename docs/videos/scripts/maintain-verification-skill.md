# maintain-verification-skill — Quando o app mudou e o roteiro ficou velho

- **Skill:** `maintain-verification-skill`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~36–39 s (124 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Lupa voxel procura botão `COPIAR` num painel de cobrança redesenhado e encontra só espaço vazio | `CADÊ O BOTÃO?` | Pop + erro seco |
| 5–11s | Problema | 2 | Luz vermelha pisca com três etiquetas embaralhadas: `DOC?`, `TESTE?`, `BUG?` | `FALHA MISTERIOSA` | Alarme confuso |
| 11–31s | Virada `/maintain-verification-skill` | 3–8 | Placa `/maintain-verification-skill` organiza 3 caixas verticais (`DOC VELHA`, `FURO HARNESS`, `BUG REAL`); cada falha cai na caixa certa; checklist de 5 features fica verde ao vivo com pasta `.cursor/skills/verify-*` indicada como caminho manual no MCode | `1. LÊ CÓDIGO` · `2. SEPARA EM 3` · `3. RODA AO VIVO` | Triagem mecânica + carimbos |
| 31–38s | Payoff | 9 | Painel final exibe status `CLEAN / CHANGED` com selo de evidência preservada | `COBERTURA HONESTA` | Ding limpo |

## Look-Check obrigatório antes do render total
- [ ] As 3 caixas de classificação (`DOC VELHA`, `FURO HARNESS`, `BUG REAL`) alinhadas em coluna vertical com folga lateral em `1080×1920`.
- [ ] Aviso de caminho manual `.cursor/skills/verify-*/` visível sem sobrepor a lista das 5 features testadas.
- [ ] Texto `CADÊ O BOTÃO?` no gancho bem acima da tela de cobrança para a lupa não cobrir as letras.
