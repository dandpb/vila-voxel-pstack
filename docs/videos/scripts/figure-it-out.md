# figure-it-out — Playbook sob medida para 40 rotas

- **Skill:** `figure-it-out`
- **Bairro:** Ponte do Paralelismo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~34–38 s (110 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `figure-it-out · Playbook sob medida com rigor`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /figure-it-out separa decisões irreversíveis de passos simples e cria um fluxo verificável com trilha de decisões.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** migrar 40 endpoints não encaixa em nenhuma skill pronta; ao mesmo tempo, não dá para aplicar burocracia pesada num ajuste simples de tela nem improvisar numa mudança de schema de banco.
- **Regra de ouro da skill (`skills.js`):** escrever o `done` como predicado verificável, calibrar o rigor separando portas de mão única (irreversíveis) de passos reversíveis, montar o harness antes e rodar cada fatia como hipótese com trilha de decisões.
- **Limitação a respeitar (`parcial`):** no MiniMax Code faltam a ferramenta de `todolist` do Cursor, `git worktree` e subagentes em nuvem; o vídeo mostra o método de classificação de risco, testes prévios e registro de escolhas no fluxo local.

## Texto falado (`script.txt` — 1 frase por linha)
1. Quarenta rotas antigas para migrar e nenhuma skill pronta serve!
2. Improvisar no escuro vira bagunça, mas burocracia demais trava qualquer ajuste simples.
3. Mexer no schema do banco é irreversível, já ajustar uma tela tem volta fácil.
4. A skill figure it out desenha um plano sob medida com trilha clara.
5. Primeiro, define o resultado final e separa passos irreversíveis dos reversíveis.
6. Depois, cria os testes antes e quebra tudo em entregas pequenas.
7. Cada etapa roda como teste: muda pouco, mede e reverte se piorar.
8. Mesmo sem lista automática nem nuvem no MiniMax Code, o controle de risco funciona igual.
9. Sem roteiro pronto, você cria um plano seguro e fácil de auditar!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Bloco gigante `40 ROTAS` cai diante de uma prateleira de moldes vazios onde nenhum encaixa | `NENHUM MOLDE SERVE` | Baque metálico |
| 4–12s | Problema | 2–3 | À esquerda, fila sem mapa colide; à direita, duas portas: cofre pesado `SCHEMA DB` (mão única) vs porta giratória `BOTÃO UI` (tem volta) | `BANCO: SEM VOLTA` · `TELA: TEM VOLTA` | Porta pesada + gira leve |
| 12–30s | Virada `/figure-it-out` | 4–8 | Placa `/figure-it-out` acende mapa com linha do tempo: bloco `DONE = 40/40 OK`, escudo de teste montado antes, e cubinhos pequenos passando um por um (1 falha e volta, próximo avança) | `1. RISCO` · `2. TESTE ANTES` · `3. FATIAS` | Cliques de trilha + revert rápido |
| 30–36s | Payoff | 9 | As 40 rotas viram blocos alinhados ligados por uma fita luminosa de `TRILHA AUDITÁVEL` | `PLANO AUDITÁVEL` | Som de conclusão limpo |

## Look-Check obrigatório antes do render total
- [ ] Comparativo visual `SCHEMA DB` vs `BOTÃO UI` cabe com folga horizontal em `1080×1920` sem cortar rótulos.
- [ ] Animação da fatia que falha e reverte fica claramente visível no centro sem ser encoberta pelos textos superiores.
- [ ] Texto `40/40 OK` e `PLANO AUDITÁVEL` bem contrastados para leitura imediata no totem da sala `figure-it-out`.
