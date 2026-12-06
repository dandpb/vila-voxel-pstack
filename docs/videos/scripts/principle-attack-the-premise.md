# principle-attack-the-premise — Pare de remendar e teste a suspeita

- **Skill:** `principle-attack-the-premise`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–40 s (122 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-attack-the-premise · Teste a premissa antes`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-attack-the-premise quebra ciclos de remendos repetidos testando a hipótese por trás do erro.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o teste de login falha três vezes seguidas só no CI; o dev assume que o CI é lento e vai aumentando o timeout sem sucesso — até medir e ver que o relógio do container estava errado. (Ou otimiza algoritmo lento quando o gargalo era o tamanho do lote.)
- **Regra de ouro da skill (`skills.js`):** quando correções repetidas falham igual, explicitar e testar a premissa que o time assumiu antes de escrever outro patch (usada por `poteto-mode`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Três tentativas seguidas de consertar o teste de login e ele continua falhando na esteira!
2. Toda vez o time assume que o servidor está lento e aumenta mais um pouco o tempo de espera.
3. O erro não muda nada, só a pilha de remendos cresce.
4. O princípio attack the premise manda parar de chutar e atacar a própria suposição.
5. Primeiro, você escreve claro o que todo mundo está assumindo: a esteira roda devagar.
6. Depois, faz um teste rápido medindo o tempo real do passo que quebra.
7. A surpresa aparece na hora: o servidor não estava lento, o relógio do contêiner é que estava errado!
8. Com a premissa derrubada, o ajuste vai direto no relógio.
9. Falhou três vezes igual? Desconfie da sua certeza.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Card `LOGIN TEST` pisca vermelho `FALHA #3` acima da esteira | `FALHOU DE NOVO!` | Buzzer triplo |
| 4–14s | Problema | 2–3 | Dev voxel cola três adesivos `+5s`, `+10s`, `+30s` em cima do teste enquanto o cronômetro continua estourando vermelho | `MAIS ESPERA` · `MESMO ERRO` | Fita rasgando + erro |
| 14–29s | Virada `/principle-attack-the-premise` | 4–7 | Placa `/principle-attack-the-premise` puxa o cartão da hipótese `PREMISSA: CI LENTO`; medidor dispara sonda que ilumina o relógio torto do contêiner marcado `-120s`; carimbo `PREMISSA FALSA` racha a placa antiga | `1. ESCREVE PREMISSA` · `2. MEDE O PASSO` · `3. RELÓGIO TORTO` | Radar + vidro trincando |
| 29–36s | Payoff | 8–9 | Ponteiros do relógio alinham em `0ms`, os três adesivos de timeout somem e o teste `LOGIN` fica verde na primeira | `CERTEZA TESTADA` | Sino verde limpo |

## Look-Check obrigatório antes do render total
- [ ] Os adesivos `+5s`, `+10s`, `+30s` ficam presos ao bloco do teste sem tapar o título `MAIS ESPERA`.
- [ ] O relógio do contêiner em destaque central tem ponteiros grossos e leitura `-120s` clara em `1080×1920`.
- [ ] A frase `RELÓGIO TORTO` não colide com o carimbo `PREMISSA FALSA` no clímax.
