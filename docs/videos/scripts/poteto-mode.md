# poteto-mode — O deploy das 14h que derrubou o login

- **Skill:** `poteto-mode`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado` (`37.67 s` · `4.01 MB` · `-14.9 LUFS` · `yuv420p`)
- **Artefatos gerados:** [poteto-mode.mp4](../../../public/videos/poteto-mode.mp4) · [poteto-mode-poster.jpg](../../../public/videos/poteto-mode-poster.jpg)
- **Duração alvo:** ~36–40 s (114 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `poteto-mode · Sem chute no escuro`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /poteto-mode escolhe o playbook certo, exige evidência real antes de editar e entrega respostas curtas e verificadas.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o login falha após o deploy das 14h; sem disciplina, o agente chuta hipóteses e devolve um textão enrolado.
- **Regra de ouro da skill (`skills.js`):** escolher o playbook adequado (aqui, *Correção de bug*), reproduzir e investigar com evidência de runtime antes de mexer no código, validar na mesma superfície e responder curto, rotulando fato medido vs. palpite.
- **Limitação a respeitar (`parcial`):** não prometer subagente `poteto-agent`, modelos nomeados do Cursor ou Custom Mode no MiniMax Code — focar no método de trabalho, playbooks e disciplina de resposta.

## Texto falado (`script.txt` — 1 frase por linha)
1. Deploy das duas da tarde subiu, e o login parou na hora!
2. Sem método, o agente sai chutando hipótese, troca três arquivos e ainda manda um textão cheio de certeza.
3. Com o poteto mode ativado, a postura muda antes da primeira linha de código.
4. Primeiro, ele puxa o guia de correção de bug e reproduz a falha ao vivo.
5. Só depois de ver a evidência real na tela é que ele mexe no código.
6. Em seguida, testa exatamente na mesma tela do login e cola a saída real do erro resolvido.
7. Nada de rodeio, travessão ou palpite disfarçado de fato.
8. Menos chute, prova na mão e resposta direta.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Relógio marca `14:00 · DEPLOY!`; tela de login no centro pisca `401 FALHOU!`; dev arregala os olhos | `14:00 · DEPLOY!` · `401 FALHOU!` | Alarme curto + erro |
| 4–11s | Problema | 2 | Agente genérico abre 3 janelas chutando patches aleatórios e solta pergaminho gigante de texto enrolado ao lado | `CHUTE 1..3` · `TEXTÃO — PROSA` | Teclado rápido + buzzer |
| 12–31s | Virada `/poteto-mode` | 3–6 | Cartão `/poteto-mode` brilha em verde; puxa ficha `PLAYBOOK: BUG FIX`, captura log real do `401`, aplica ajuste cirúrgico em 1 linha e re-testa no mesmo navegador até virar `200 OK` | `1. REPRO AO VIVO` · `2. EVIDÊNCIA REAL` · `3. TESTA IGUAL` | Chime de playbook + clique + sucesso |
| 31–38s | Payoff | 7–8 | Rolão de texto encolhe para um card limpo de 3 linhas (`MEDIDO: 200 OK · Login restaurado`) | `PROVA > PALPITE` | Selo de aprovação |

## Look-Check obrigatório antes do render total
- [x] Cartão `14:00 · DEPLOY!` e ícone `!` livres de sobreposição sobre a tela de login.
- [x] Pergaminho `TEXTÃO — PROSA` no Ato 2 posicionado à direita sem cobrir os 3 quadros de chute.
- [x] Placa `TEXTÃO?` / `LIMPO ✓`, cabeçalho `/poteto-mode · MODO` e efeitos visuais (`burstV`, `burstT`, `checkP`) sem corte de borda nem colisão de texto em todas as cenas.
