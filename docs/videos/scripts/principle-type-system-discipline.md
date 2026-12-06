# principle-type-system-discipline — O compilador barra antes do bug

- **Skill:** `principle-type-system-discipline`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~34–40 s (111 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-type-system-discipline · Tipos que travam erros`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-type-system-discipline usa tipos marcados e validação na borda para o compilador rejeitar estados inválidos.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** `focusAgent(id: string)` aceita um id de usuário por engano porque ambos são `string`, deixando o agente inválido em execução; ou `process.env.PORT` entra como string solta e o servidor sobe na porta 0.
- **Regra de ouro da skill (`skills.js`):** fazer o compilador rejeitar estados impossíveis e tipos misturados (conversa direto com `typescript-best-practices` e `poteto-mode`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Uma função espera o código de um agente, mas recebe o código de um usuário.
2. Como os dois são apenas texto genérico, ninguém avisa e o sistema quebra em produção.
3. O mesmo acontece quando uma variável de ambiente chega sem validação e o servidor sobe na porta zero.
4. O princípio type system discipline coloca o compilador para trabalhar como segurança na entrada.
5. Primeiro, você marca cada identificador com um tipo próprio, que nunca se mistura.
6. Depois, valida dados externos uma única vez bem na borda do sistema.
7. Se alguém tentar passar o código errado, o código nem compila.
8. Checagens espalhadas lá dentro simplesmente desaparecem.
9. Estado inválido? O compilador barra na porta.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Crachá `USER_42` desliza liso para dentro da porta `focusAgent(string)` | `ID TROCADO PASSOU` | Bip falso positivo |
| 4–14s | Problema | 2–3 | Dentro da sala, robô agente pisca em vermelho com tela `PORTA 0` ao lado de crachás genéricos `string` todos iguais | `TUDO É STRING` · `PORTA 0` | Alarme grave |
| 14–29s | Virada `/principle-type-system-discipline` | 4–8 | Placa `/principle-type-system-discipline` instala um scanner na borda: crachás ganham cores e selos distintos (`AgentId` vs `UserId`), e `parsePort` barra entrada vazia na portaria; quando `UserId` tenta entrar em `focusAgent`, o compilador trava o portão antes de rodar | `1. MARCA O TIPO` · `2. VALIDA NA BORDA` · `3. ERRO NO BUILD` | Escudo metálico + trava |
| 29–36s | Payoff | 9 | Só o crachá `AgentId` azul entra limpo, servidor acende `PORTA 3000` em verde e código interno fica livre de `if` | `COMPILOU, TÁ SEGURO` | Encaixe magnético verde |

## Look-Check obrigatório antes do render total
- [ ] Os dois crachás (`UserId` e `AgentId`) escalonados em profundidade não colidem com o título `ID TROCADO PASSOU`.
- [ ] A portaria de validação na borda mantém margem lateral segura dentro de `1080×1920`.
- [ ] Texto `ERRO NO BUILD` contrasta bem contra o portão travado, legível no totem da sala.
