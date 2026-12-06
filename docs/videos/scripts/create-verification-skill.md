# create-verification-skill — Prova ao vivo antes de dizer que funciona

- **Skill:** `create-verification-skill`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.5/10 · 1 rodada)` (`44.53 s` · `4.24 MB` · `-14.6 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [create-verification-skill.mp4](../../../public/videos/create-verification-skill.mp4) · [create-verification-skill-poster.jpg](../../../public/videos/create-verification-skill-poster.jpg)
- **Duração medida:** `44.53 s` (119 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `create-verification-skill · Roteiro de prova real`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /create-verification-skill cria e testa uma skill que dirige o app como o usuário, respeitando o limite do caminho .cursor no MiniMax Code.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o repositório é uma CLI de deploy e ninguém tem um jeito roteirizado de subir o app, dirigir uma feature como usuário real e provar que a evidência sobrevive à limpeza.
- **Regra de ouro da skill (`skills.js`):** entrevistar o projeto (superfície, start, como dirigir, o que capturar), gerar os blocos Launch, Doctor, Drive, Evidence, Cleanup e Helpers mais o mapa de features, e rodar tudo de ponta a ponta uma vez antes de entregar.
- **Limitação a respeitar (`parcial`):** grava a skill gerada em `.cursor/skills/verify-<app>/`, caminho que o MiniMax Code não registra automaticamente como skill ativa.

## Texto falado (`script.txt` — 1 frase por linha)
1. Todo mundo jura que o app funciona, até quebrar em produção.
2. Sem roteiro de prova, cada agente inventa um teste solto e pula a limpeza.
3. A skill create verification skill cria um piloto automático real para testar seu projeto.
4. Primeiro, entrevista o repo: como o app sobe, como checar saúde e o que capturar.
5. Depois, monta o mapa de features e escreve a skill de verificação completa.
6. Só gerar arquivo não basta, porque receita sem rodar ainda é rascunho.
7. Então ela sobe o app, testa uma feature, salva a evidência e faz a limpeza.
8. No MiniMax Code, a pasta ponto cursor skills não registra sozinha; use como guia local.
9. Prova rodando ao vivo vale mais que promessa no README.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–3,8s | Gancho | 1 | Monitor na praça exibe `FUNCIONA MESMO?` (`DEPLOY OK VERDE!` · `Fumaça e erro em produção` · `E SEM ROTEIRO DE PROVA?`) | `FUNCIONA MESMO?` · `DEPLOY OK VERDE!` | Pluck atento |
| 3,8–8,7s | Problema | 2 | No escritório, `TESTE IMPROVISADO` e `SEM PILOTO REAL` viram alarme vermelho no frame 178 (`FALHA NA ENTREGA! ✖` / `CAOS NO TESTE! ✖`) | `TESTE SOLTO SEM LIMPEZA` → `QUEBROU EM PRODUÇÃO! ✖` | Whoosh + batida grave + buzzer |
| 8,7–40,5s | Virada `/create-verification-skill` | 3–8 | No Laboratório de Verificação (`/create-verification-skill`), exibe `CREATE-VERIFICATION`, `1. ENTREVISTA O REPO`, `2. GERA ROTEIRO + MAPA`, `3. PROVA AO VIVO E LIMPA` e em `34,5s` o card âmbar `PARCIAL NO MCODE` (`✖ .cursor/skills não registra só`) | `1. ENTREVISTA O REPO` · `2. GERA ROTEIRO + MAPA` · `3. PROVA AO VIVO E LIMPA` · `PARCIAL NO MCODE` | Whoosh + stamps + key clicks |
| 40,5–44,5s | Payoff | 9 | No frame 1215 vira esmeralda `PROVA AO VIVO ✓` com luz dourada e selo `PRONTO ✓` | `PROVA AO VIVO ✓` · `ZERO PROMESSA NO README ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Telas `TESTE IMPROVISADO` e `SEM PILOTO REAL` alinhadas com zero sobreposição no impacto do frame 178.
- [x] Card `PARCIAL NO MCODE` citando `.cursor/skills` sem colidir com o robô nem cortar nas bordas de `1080×1920`.
- [x] Painel final `PROVA AO VIVO ✓` e totem `MAPEIA` → `AO VIVO` → `PARCIAL` → `PRONTO ✓` legíveis na miniatura.
