# principle-redesign-from-first-principles — Redesenhar em vez de remendar

- **Skill:** `principle-redesign-from-first-principles`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–40 s (121 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-redesign-from-first-principles · Pense do zero`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-redesign-from-first-principles remodela o sistema como se o requisito novo existisse desde o começo.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** uma agenda foi feita para eventos de data única; quando chegam eventos recorrentes, o time quer enfiar um campo extra por cima do modelo antigo (ou colocar uma classe extra em 40 seletores CSS para tema escuro).
- **Regra de ouro da skill (`skills.js`):** redesenhar o modelo como se o requisito novo tivesse sido fundamental desde o início, propagando tipos, docs e exemplos (usada por `poteto-mode`, `arena` e `no-comments`).

## Texto falado (`script.txt` — 1 frase por linha)
1. A agenda do sistema só conhecia eventos com uma única data fixa.
2. Agora o cliente pediu eventos que se repetem toda semana, e alguém quer só encaixar um campo extra ali no meio.
3. Cada regra nova vira gambiarra em cima de um desenho que nasceu para outra coisa.
4. O princípio redesign from first principles troca o encaixe forçado por um recomeço limpo.
5. Primeiro, você lê todos os pontos que tocam naquela agenda para entender o todo.
6. Depois pergunta: como esse modelo seria se repetição existisse desde o primeiro dia?
7. A data única vira uma agenda com regras e ocorrências de fábrica.
8. O código, os tipos e os exemplos acompanham o novo desenho sem remendo.
9. Requisito mudou o centro? Redesenhe a base.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Bloco de calendário simples com apenas 1 pino `DATA ÚNICA` | `SÓ UMA DATA?` | Pop suave |
| 4–14s | Problema | 2–3 | Engrenagem `RECORRÊNCIA` tenta entrar à força num buraco quadrado do calendário, rachando caixas e gerando extensões tortas | `ENCAIXE FORÇADO` | Metal raspando + alerta |
| 14–29s | Virada `/principle-redesign-from-first-principles` | 4–8 | Placa `/principle-redesign-from-first-principles` abre prancheta limpa: lê os fios ligados à agenda e substitui o bloco antigo por um motor modular `REGRA -> OCORRÊNCIAS`, atualizando cartões de `TIPOS` e `DOCS` junto | `1. LÊ O TODO` · `2. MODELO DO ZERO` · `3. PROPAGA TUDO` | Desenho rápido + snap |
| 29–36s | Payoff | 9 | Calendário gira suave marcando toda terça-feira em blocos alinhados verdes, sem extensões penduradas | `BASE NOVA, ZERO REMENDO` | Acorde limpo |

## Look-Check obrigatório antes do render total
- [ ] A engrenagem `RECORRÊNCIA` e a caixa rachada ficam centralizadas dentro da zona segura vertical de `1080×1920`.
- [ ] Os cartões `TIPOS` e `DOCS` atualizados ficam em cascata vertical ou em profundidade `Z` sem cortar nas bordas laterais.
- [ ] O título `MODELO DO ZERO` tem contraste nítido sobre a prancheta da cena 3.
