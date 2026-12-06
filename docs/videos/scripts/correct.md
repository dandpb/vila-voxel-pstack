# correct — Trava o erro no código, não na memória

- **Skill:** `correct`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (119 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Dois bots em fila importam o mesmo bloco rachado `legacyHelper.ts` e caem no mesmo buraco | `DE NOVO ESSE IMPORT?!` | Queda cômica + erro |
| 4–12s | Problema | 2 | Cartaz `NÃO EDITE NA MÃO` no mural é ignorado por bot distraído passando direto | `AVISO NÃO TRAVA` | Assovio + papel rasgando |
| 12–31s | Virada `/correct` | 3–7 | Detetive `/correct` abre linha do tempo (`COMMITS` + `REVERTS`), tampa o buraco do `legacyHelper` com grade de aço e instala catraca de `LINT` exibindo placa `USE: billing.newHelper()` | `1. LÊ HISTÓRICO` · `2. FECHA CAMINHO` · `3. PROVA NO PASSADO` | Martelo metálico + tranca |
| 31–38s | Payoff | 8 | Replay rápido do erro antigo bate na catraca, mostra o caminho certo em verde e passa liso | `ERRO IMPOSSÍVEL DE NOVO` | Clique firme + chime |

## Look-Check obrigatório antes do render total
- [ ] Bots em fila escalonados em profundidade (`Z`) no Ato 1 para não cortar ombros nem placas nas bordas de `1080×1920`.
- [ ] Mensagem do lint (`USE: billing.newHelper()`) curta e com fonte grande para leitura no totem da sala `correct`.
- [ ] Grade de aço no buraco não deve cobrir o texto `2. FECHA CAMINHO` na virada.
