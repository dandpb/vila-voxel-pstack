# create-formal-verification-skill — Quando um teste comum não pega corrida de dados

- **Skill:** `create-formal-verification-skill`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~36–39 s (125 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `create-formal-verification-skill · Prova matemática de invariantes`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) explicando de forma simples quando usar verificação formal contra bugs de concorrência, e as toolchains externas exigidas (TLC/Java ou Lean 4).`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** dois workers de retry podem pegar o mesmo job ao mesmo tempo e cobrar o cliente duas vezes; um teste comum só olha uma execução de cada vez e não explora todas as ordens possíveis de eventos.
- **Regra de ouro da skill (`skills.js`):** identificar se a propriedade crítica pede model checker (ordem de eventos) ou verificador no código, escrever a regra inviolável (ex.: nunca dois workers seguram o mesmo lease), e provar que a checagem falha numa alteração descartável antes de confiar nela.
- **Limitação a respeitar (`parcial`):** exige toolchain externa instalada (TLC com Java via mise, ou Lean 4) com acesso de rede na primeira execução para rodar a verificação formal.

## Texto falado (`script.txt` — 1 frase por linha)
1. Os testes passaram no seu PC, mas em produção dois robôs cobraram o mesmo pedido.
2. Testes comuns rodam um caminho por vez e raramente acertam o segundo exato da colisão.
3. A skill create formal verification skill cria uma prova matemática para a regra mais crítica.
4. Para ordem de eventos, ela usa um checador de modelos que testa todas as combinações.
5. Você escreve a regra sagrada: nunca dois robôs seguram o mesmo trabalho juntos.
6. Antes de confiar, ela quebra o código numa cópia descartável para provar que o alarme toca.
7. Só lembre que rodar isso exige toolchain externa, como Java com TLC ou Lean quatro.
8. Por fim, registra os arquivos cobertos e o commit exato provado.
9. Concorrência crítica não se testa na sorte, se prova antes.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Dois robôs voxel pegam o mesmo pacote `JOB 42` simultaneamente; máquina registradora dispara duas moedas vermelhas | `COBRANÇA DUPLA!` | Caixa registradora dupla + erro |
| 5–10s | Problema | 2 | Linha de teste verde passa reto por um único trilho enquanto 10 cruzamentos invisíveis piscam ao fundo | `TESTE SÓ VÊ 1 CAMINHO` | Trem passando |
| 10–32s | Virada `/create-formal-verification-skill` | 3–8 | Placa `/create-formal-verification-skill` abre grade combinatória explorando todos os caminhos; regra `1 ROBÔ POR JOB` trava no topo; mutação vermelha quebra a regra e dispara sirene provando eficácia; card lateral mostra requisitos `Java + TLC / Lean 4` | `1. TODAS AS ORDENS` · `2. REGRA SAGRADA` · `3. QUEBRA DE TESTE` | Pulso radar + sirene rápida + carimbo |
| 32–39s | Payoff | 9 | Cadeado dourado fecha sobre a fila com tag do commit provado | `INVARIANTES PROVADOS` | Trava metálica firme |

## Look-Check obrigatório antes do render total
- [ ] Os dois robôs voxel disputando `JOB 42` escalonados em profundidade (`Z`) para não encostarem nas bordas em `1080×1920`.
- [ ] Grade de combinações e selo de requisito `Java + TLC / Lean 4` com contraste alto e sem sobrepor o texto da regra `1 ROBÔ POR JOB`.
- [ ] Animação da mutação descartável claramente diferenciada em vermelho antes de voltar ao cadeado dourado.
