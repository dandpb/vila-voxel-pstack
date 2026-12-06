# principle-never-block-on-the-human — Faz o reversível e mostra pronto

- **Skill:** `principle-never-block-on-the-human`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–40 s (123 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-never-block-on-the-human · Age e mostra depois`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-never-block-on-the-human escolhe o caminho reversível e entrega pronto em vez de travar o fluxo com perguntas.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o pedido não especifica se a pasta se chama `src/` ou `source/`, e o agente para a sessão esperando resposta; ou encontra um import com letra trocada no build e congela tudo em vez de anotar e corrigir no bloco seguinte.
- **Regra de ouro da skill (`skills.js`):** seguir com o trabalho reversível usando a convenção mais sensata do repositório e mostrar o resultado claro para revisão humana, em vez de perguntar se pode fazer (usada por `poteto-mode` e `figure-it-out`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Você pediu para organizar o projeto, voltou vinte minutos depois e o agente não fez nada!
2. Ele travou tudo só para perguntar se a pasta devia se chamar src ou source.
3. Quando o agente para a cada dúvida pequena, você vira o gargalo do próprio trabalho.
4. O princípio never block on the human quebra essa trava na hora.
5. Se a decisão é fácil de desfazer, o agente escolhe o padrão mais curto e comum do projeto.
6. Move os arquivos, ajusta os caminhos e roda a compilação sem parar a esteira.
7. Se aparecer um erro pequeno, anota e corrige já na rodada seguinte.
8. No fim, entrega tudo pronto e explica a escolha para você só aprovar ou ajustar.
9. Trabalho reversível? Faz primeiro, mostra depois.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Relógio gira rápido 20 minutos enquanto robô dev está parado segurando placa `?` | `20 MIN PARADO?` | Tique-taque rápido |
| 4–14s | Problema | 2–3 | Balão gigante `SRC OU SOURCE?` bloqueia a esteira inteira; humano atrás de fila de alertas tenta responder | `TRAVADO NA DÚVIDA` | Buzzer de pausa |
| 14–29s | Virada `/principle-never-block-on-the-human` | 4–8 | Placa `/principle-never-block-on-the-human` solta o freio: robô escolhe a pasta `SRC`, arruma os arquivos, roda `BUILD OK` e gera cartão resumo `ESCOLHI SRC · REVERSÍVEL` | `1. ESCOLHE PADRÃO` · `2. EXECUTA TUDO` · `3. MOSTRA PRONTO` | Engrenagens rápidas + build ok |
| 29–36s | Payoff | 9 | Humano aprova com um único joinha verde no cartão entregue enquanto o projeto já está limpo | `FEITO E REVISÁVEL` | Sino positivo |

## Look-Check obrigatório antes do render total
- [ ] O balão `SRC OU SOURCE?` não ultrapassa as bordas laterais nem cobre o rosto do robô em `1080×1920`.
- [ ] Robô na frente e humano atrás em `Z` escalonado garantem leitura clara sem choque horizontal.
- [ ] Cartão final `ESCOLHI SRC · REVERSÍVEL` tem fonte grande e legível na miniatura do totem.
