# recall — Onde foi que eu parei mesmo?

- **Skill:** `recall`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–38 s (116 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Dev voxel abre o editor e vê 4 branches abertas com pontos de interrogação girando | `ONDE EU PAREI?` | Som de vento + pop |
| 5–10s | Problema | 2 | Fantasma de um patch antigo volta em loop com placa `REVERTIDO 2X` | `MESMO ERRO DE NOVO` | Loop metálico |
| 10–31s | Virada `/recall` | 3–8 | Placa `/recall` puxa trilho `7 DIAS · CHECKOUT`; cruza cards `GIT + PR + TICKET` (com aviso sutil de pasta `~/.cursor/projects` ausente no MCode) e monta 1 cápsula compacta mostrando branch ativa, bug revertido e `PRÓXIMO PASSO` | `1. FILTRA PROJETO` · `2. CRUZA PISTAS` · `3. PRÓXIMO PASSO` | Ímãs conectando + carimbo |
| 31–38s | Payoff | 9 | Cápsula luminosa se encaixa na mesa e dev retoma o teclado sem hesitar | `VOLTA EM 1 MIN` | Ding de partida |

## Look-Check obrigatório antes do render total
- [ ] Cápsula final (`BRANCH`, `REVERTIDO`, `PRÓXIMO PASSO`) com máximo de 3 linhas curtas e largura segura para `1080×1920`.
- [ ] Ícone de aviso da pasta `~/.cursor/projects` discreto e sem cobrir os cards `GIT` e `PR`.
- [ ] Pontos de interrogação do Gancho acima da cabeça do dev sem encostar no texto `ONDE EU PAREI?`.
