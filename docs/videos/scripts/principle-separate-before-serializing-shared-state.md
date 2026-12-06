# principle-separate-before-serializing-shared-state — Dois agentes, um state.json

- **Skill:** `principle-separate-before-serializing-shared-state`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (117 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-separate-before-serializing-shared-state · Separa antes do lock`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-separate-before-serializing-shared-state elimina conflitos de escrita dando arquivos ou branches próprias antes de recorrer a locks.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** dois agentes escrevem ao mesmo tempo no mesmo `state.json` (ou disputam a mesma branch `main`), sobrescrevendo os campos um do outro; tentar resolver direto com lock cria fila e gargalo.
- **Regra de ouro da skill (`skills.js`):** eliminar o compartilhamento de escrita primeiro (arquivo, diretório ou branch por agente) e juntar os resultados na leitura; só serializar acesso quando o recurso compartilhado for invariante real.

## Texto falado (`script.txt` — 1 frase por linha)
1. Dois agentes trabalhando rápido no mesmo arquivo de estado. O que pode dar errado?
2. Um grava a tarefa A, o outro sobrescreve na mesma hora e apaga tudo!
3. Aí o time tenta resolver com fila e trava todo mundo esperando um lock.
4. O princípio separate before serializing shared state ataca a raiz da briga.
5. Primeiro, elimine o compartilhamento dando um arquivo ou branch exclusiva para cada agente.
6. Ninguém escreve no território do outro durante a execução paralela.
7. Só na hora da leitura final é que os resultados se juntam num ponto claro.
8. Apenas quando o recurso único for inevitável você cria um lock de verdade.
9. Não faça fila na porta estreita: dê uma mesa para cada um!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Dois agentes escalonados em profundidade correm para escrever no mesmo caderno `state.json` sobre uma mesa estreita | `2 AGENTES, 1 ARQUIVO` | Passos rápidos |
| 4–13s | Problema | 2–3 | Agente A carimba `A`, Agente B passa borracha por cima com `B`; aparece cadeado `LOCK` e os dois ficam parados batendo o pé na fila | `SOBRESCREVE OU TRAVA` | Borracha + cadeado batendo |
| 13–30s | Virada `/principle-separate-before-serializing-shared-state` | 4–8 | Placa `/principle-separate-before-serializing-shared-state` divide a mesa em duas estações (`agent-a.json` e `agent-b.json` / branches próprias) que escrevem em paralelo e depois funilam para um leitor final | `1. SEPARA DESTINO` · `2. ZERO CONFLITO` · `3. JUNTA NA LEITURA` | Divisão limpa + 2 carimbos juntos |
| 30–36s | Payoff | 9 | Ambos entregam seus dados ao mesmo tempo sem fila e o painel final junta `A + B` completo | `MESA PRÓPRIA, ZERO FILA` | Encaixe duplo verde |

## Look-Check obrigatório antes do render total
- [ ] Os dois agentes posicionados em `Z` diferente (um mais à frente à esquerda, outro recuado à direita) para não encostarem nas bordas em `1080×1920`.
- [ ] Rótulos `agent-a.json` e `agent-b.json` bem separados verticalmente na mesa para leitura nítida no totem.
- [ ] Cadeado `LOCK` no Ato 2 não cobre o rosto de nenhum dos personagens.
