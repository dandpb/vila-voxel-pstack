# create-verification-skill — Prova ao vivo antes de dizer que funciona

- **Skill:** `create-verification-skill`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–38 s (119 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Terminal 3D exibe `deploy OK` verde, mas caixa de produção ao lado solta fumaça e apita erro | `FUNCIONA MESMO?` | Beep de sucesso + alarme curto |
| 5–13s | Problema | 2 | Agente voxel improvisando comandos aleatórios no teclado; arquivos temporários se acumulam na mesa | `TESTE SOLTO` | Digitação caótica |
| 13–31s | Virada `/create-verification-skill` | 3–8 | Placa `/create-verification-skill` surge; blueprint se monta em 6 blocos (`Launch` → `Doctor` → `Drive` → `Evidence` → `Cleanup` → `Helpers`); robô executa o fluxo inteiro, salva carimbo `EVIDÊNCIA` e varre lixo temporário; selo lateral discreto mostra `.cursor/skills` | `1. MAPEIA APP` · `2. GERA ROTEIRO` · `3. PROVA AO VIVO` | Snap modular + clique câmera + vassoura |
| 31–38s | Payoff | 9 | Carimbo `EVIDÊNCIA INTACTA` brilha sobre mesa limpa ao lado do selo de limite MCode | `PROVA REALIZADA` | Acorde de confirmação |

## Look-Check obrigatório antes do render total
- [ ] Os 6 blocos do fluxo (`Launch`, `Doctor`, `Drive`, `Evidence`, `Cleanup`, `Helpers`) empilhados em 2 colunas estreitas com margem horizontal segura em `1080×1920`.
- [ ] Selo informativo `.cursor/skills` no ato da Virada posicionado abaixo do card central sem colidir com o robô nem cortar na borda.
- [ ] Carimbo final `EVIDÊNCIA INTACTA` legível no centro superior mesmo em miniatura no totem da sala.
