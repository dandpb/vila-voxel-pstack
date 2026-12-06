# principle-guard-the-context-window — O log de 40 MB na sala pequena

- **Skill:** `principle-guard-the-context-window`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (113 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-guard-the-context-window · Proteja a memória principal`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-guard-the-context-window delega logs pesados e varreduras para subagentes, mantendo só resumos limpos na conversa principal.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o build despeja 40 MB de log (ou uma varredura de 30 arquivos) direto na janela principal e o agente perde o fio do plano; com a memória sufocada, começa a alucinar.
- **Regra de ouro da skill (`skills.js`):** mandar o trabalho pesado para subagentes isolados e manter na conversa principal apenas resumos curtos, vereditos e caminhos para o arquivo completo.

## Texto falado (`script.txt` — 1 frase por linha)
1. O build falhou e despejou quarenta megas de log direto no chat principal!
2. No minuto seguinte, o agente já esqueceu o plano e começou a inventar código.
3. Encher a janela de contexto com lixo bruto deixa qualquer modelo tonto e caro.
4. O princípio guard the context window protege a memória principal como cofre.
5. Primeiro, mande logs gigantes e buscas pesadas para subagentes isolados.
6. Em varreduras grandes, divida em grupos pequenos e peça só vereditos curtos.
7. Na conversa principal, guarde apenas o resumo dos erros e o caminho do arquivo.
8. Assim o cérebro central continua leve, focado e lembrando de cada decisão.
9. Trabalho pesado vai para fora: na mesa principal só entra o resumo!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Tubo de descarga desaba uma montanha de caixas `40 MB LOG` em cima da mesa minúscula do agente | `40 MB NO CHAT!` | Avalanche de caixas |
| 4–13s | Problema | 2–3 | Mesa soterra o plano azul que estava lá; agente fica tonto com estrelinhas girando e solta código torto | `ESQUECEU O PLANO` | Desabamento + som tonto |
| 13–30s | Virada `/principle-guard-the-context-window` | 4–8 | Placa `/principle-guard-the-context-window` instala uma redoma na mesa principal e abre 3 mini bancadas de subagentes ao fundo: cada uma tritura um lote de log e envia apenas 1 envelope fino `RESUMO + PATH` | `1. SUBAGENTES FORA` · `2. LOTES PEQUENOS` · `3. SÓ O RESUMO` | Escudo + triturador leve + envelope |
| 30–36s | Payoff | 9 | Mesa principal fica impecável com o plano intacto e 3 cartões finos de veredito ao lado | `MEMÓRIA LEVE E FOCADA` | Clique limpo + acorde verde |

## Look-Check obrigatório antes do render total
- [ ] As 3 mini bancadas de subagentes posicionadas em camada traseira (`Z` atrás da mesa) para caberem sem apertar a largura `1080×1920`.
- [ ] Pilha de `40 MB LOG` no Ato 1 não tapa completamente o texto de gancho no terço superior.
- [ ] Cartões `RESUMO + PATH` grandes o suficiente para leitura clara no totem 3D.
