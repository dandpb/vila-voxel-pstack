# principle-sequence-verifiable-units — Um degrau verde por vez

- **Skill:** `principle-sequence-verifiable-units`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (113 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-sequence-verifiable-units · Um degrau verde`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-sequence-verifiable-units quebra lotes grandes em unidades verificáveis, avançando apenas com a anterior verde.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** renomear 12 campos de `user` para `account` de uma só vez atravessa o repositório inteiro e transforma um erro pequeno numa pilha de falhas impossível de isolar; em bugs de cálculo (como arredondamento de frete), entregar a correção sem o teste falhando antes esconde a prova.
- **Regra de ouro da skill (`skills.js`):** quebrar o trabalho em unidades verificáveis e só avançar para a próxima unidade quando a anterior estiver verde.

## Texto falado (`script.txt` — 1 frase por linha)
1. Bora renomear doze arquivos de uma vez? Parece rápido até tudo quebrar junto!
2. Quando o dev edita o repositório inteiro num pacote só, ninguém descobre onde a bomba explodiu.
3. O build fica vermelho e você perde a tarde caçando agulha no palheiro.
4. O princípio sequence verifiable units corta essa pressa pela raiz.
5. Primeiro, você muda um único arquivo e roda o typecheck na hora.
6. Só depois do sinal verde é que você avança para o próximo degrau.
7. Em bug de cálculo, primeiro entrega o teste falhando e só depois o conserto.
8. Cada unidade vira um commit limpo que passa sozinho no servidor.
9. Deu erro no caminho? O culpado é sempre o último passo!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Personagem joga 12 caixas `user → account` de uma vez numa esteira em alta velocidade | `12 DE UMA VEZ?` | Esteira acelerando |
| 4–13s | Problema | 2–3 | As 12 caixas entopem a máquina num monte vermelho fumegante; personagem procura o erro com lanterna | `TUDO VERMELHO` | Explosão cômica + alarme |
| 13–30s | Virada `/principle-sequence-verifiable-units` | 4–8 | Placa `/principle-sequence-verifiable-units` transforma o monte numa escada de degraus numerados: caixa 1 passa no check verde, vira commit; caixa 2 passa, e um card `TESTE VERMELHO → CONSERTO VERDE` aparece ao lado | `1. UM ARQUIVO` · `2. CHECK VERDE` · `3. PRÓXIMO DEGRAU` | Passos rítmicos + 3 bips verdes |
| 30–36s | Payoff | 9 | No degrau 7 surge um alerta amarelo isolado; personagem aponta exatamente para o último bloco sem derrubar os anteriores | `ERRO ISOLADO NA HORA` | Snap cirúrgico + sininho |

## Look-Check obrigatório antes do render total
- [ ] A escada de degraus verdes deve subir em diagonal suave dentro das margens seguras de `1080×1920` sem cortar os números.
- [ ] Card `TESTE VERMELHO → CONSERTO VERDE` legível sem sobrepor a esteira de caixas.
- [ ] Fumaça do entupimento no Ato 2 não cobre o texto `TUDO VERMELHO`.
