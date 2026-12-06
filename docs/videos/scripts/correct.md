# correct — Trava o erro no código, não na memória

- **Skill:** `correct`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`40.63 s` · `3.96 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [correct.mp4](../../../public/videos/correct.mp4) · [correct-poster.jpg](../../../public/videos/correct-poster.jpg)
- **Duração medida:** `40.63 s` (119 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `correct · Erro repetido vira trava`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /correct investiga erros recorrentes no histórico e os impede com código ou lint que já aponta o conserto.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** dois agentes diferentes já importaram o helper antigo apagado do módulo de cobrança, ou continuam ignorando todo sprint uma regra escrita no `AGENTS.md` sobre não editar a lista de features à mão.
- **Regra de ouro da skill (`skills.js`):** investigar commits, reverts e comentários de review para identificar a classe do erro recorrente, remover o caminho errado ou criar um lint cuja mensagem diga qual arquivo e função usar, e provar que a nova trava falha reproduzindo um erro real do passado.

## Texto falado (`script.txt` — 1 frase por linha)
1. De novo um agente importou o helper antigo ou ignorou aquela regra famosa do projeto!
2. Dar bronca no chat ou grifar o manual não impede o próximo erro igual.
3. A skill correct caça os erros repetidos no repositório e torna cada um impossível de novo.
4. Primeiro, ela lê commits, reverts e comentários de review para achar a causa recorrente.
5. Depois, remove o caminho antigo do código ou cria um lint para a regra ignorada.
6. Melhor ainda: a mensagem de erro já diz qual arquivo e função usar no lugar.
7. Por fim, ela reproduz uma falha real do passado para provar que a trava barra o erro.
8. Quando a estrutura trava o erro, ninguém precisa lembrar da regra de cabeça.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,0s | Gancho | 1 | Monitor na praça exibe `DE NOVO ESSE IMPORT?!` (`LEGACYHELPER.TS` · `Regra ignorada de novo!` · `COMO TRAVAR ISSO?`) | `DE NOVO ESSE IMPORT?!` · `LEGACYHELPER.TS` | Pluck atento |
| 5,0–9,3s | Problema | 2 | No escritório, `SÓ BRONCA NO CHAT` e `OUTRO SPRINT` viram alarme vermelho no frame 206: `CAIU NO MESMO BURACO! ✖` / `QUEBROU DE NOVO! ✖` | `AVISO NO CHAT NÃO TRAVA` → `CAIU NO MESMO BURACO! ✖` | Whoosh + batida grave + buzzer |
| 9,3–35,6s | Virada `/correct` | 3–7 | Na Torre do Modo (`/correct · MODO`), apresenta `SKILL CORRECT`, `1. HISTÓRICO NO REPO`, `2. FECHA O CAMINHO` (personagem digita no teclado), `3. MENSAGEM ENSINA` (`USE: billing.newHelper()`) e `TRAVA COMPROVADA ✓` no frame 909 | `SKILL CORRECT` · `1. HISTÓRICO NO REPO` · `2. FECHA O CAMINHO` · `3. MENSAGEM ENSINA` · `TRAVA COMPROVADA ✓` | Whoosh + key clicks + chimes |
| 35,6–40,6s | Payoff | 8 | No frame 1069 luz dourada + selo `PRONTO ✓` + `ERRO IMPOSSÍVEL DE NOVO ✓` e totem `TRAVADO / 100% SIM` | `ERRO IMPOSSÍVEL DE NOVO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Personagens escalonados em profundidade (`Z = 0.72` / `1.02`) sem cortar ombros nem placas em `1080×1920`.
- [x] Mensagem `USE: billing.newHelper()` nítida dentro da moldura com fonte grande para leitura no totem.
- [x] Cards `2. FECHA O CAMINHO` e `TRAVA COMPROVADA ✓` com alto contraste e margem lateral segura.
