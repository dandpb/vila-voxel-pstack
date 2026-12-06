# principle-boundary-discipline — Portaria na borda, paz no miolo

- **Skill:** `principle-boundary-discipline`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (112 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-boundary-discipline · Valida na borda`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-boundary-discipline valida dados externos e tipos do framework na entrada do sistema para manter o miolo em funções puras.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** `totalPedido` checa `if (!pedido) return 0` em três lugares diferentes no meio da regra de negócio, e `criarPedido` vaza o objeto `Request` do Express pela API inteira.
- **Regra de ouro da skill (`skills.js`):** validar e converter dados externos (e mapear tipos do framework para tipos de domínio) uma única vez na borda do sistema, mantendo o miolo em funções puras.

## Texto falado (`script.txt` — 1 frase por linha)
1. Olha essa função de cálculo: três checagens de nulo espalhadas lá no miolo!
2. E pior: uma função de negócio recebendo o request inteiro do servidor HTTP.
3. Misturar validação externa com regra interna deixa o código cheio de guarda repetida.
4. O princípio boundary discipline bota segurança na porta e paz lá dentro.
5. Primeiro, valide e converta o dado bruto uma única vez na entrada do sistema.
6. Mapeie objetos do framework para tipos limpos do seu próprio domínio.
7. Dentro do miolo, remova checagens redundantes e escreva funções puras fáceis de testar.
8. Se entrou pela portaria com crachá, lá dentro ninguém pede documento de novo.
9. Valide na borda e deixe o coração do código respirar!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Dado `pedido` andando num corredor e sendo parado por 3 guardas repetidos pedindo `if (!pedido)` | `3 GUARDAS NO MEIO?` | Apito triplo |
| 4–13s | Problema | 2–3 | Caixa gigante `HTTP Request` do Express entala no meio da linha de cálculo `totalPedido()` cheia de placas de pare | `REQUEST NO DOMÍNIO` | Caixa batendo + buzina |
| 13–30s | Virada `/principle-boundary-discipline` | 4–8 | Placa `/principle-boundary-discipline` cria uma portaria na entrada: JSON bruto é validado 1 vez, `Request` vira crachá limpo `Pedido`, e os 3 guardas do miolo somem deixando `totalPedido()` pura | `1. VALIDA NA PORTA` · `2. MAPEIA DOMÍNIO` · `3. MIOLO PURO` | Catraca + crachá + limpeza |
| 30–36s | Payoff | 9 | Dado entra com crachá pela portaria e desliza suave pela sala clara do cálculo sem nenhuma parada | `BORDA FORTE, MIOLO PURO` | Deslize suave + sino |

## Look-Check obrigatório antes do render total
- [ ] Corredor com portaria na parte inferior e sala pura no centro/topo para aproveitar bem a altura `1080×1920`.
- [ ] Caixa `HTTP Request` não deve encobrir o texto `REQUEST NO DOMÍNIO`.
- [ ] Rótulo do crachá `Pedido` grande e contrastado para leitura no totem da sala.
