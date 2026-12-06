# figure-it-out — Playbook sob medida para 40 rotas

- **Skill:** `figure-it-out`
- **Bairro:** Ponte do Paralelismo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.8/10 · 2 rodadas)` (`44.17 s` · `4.38 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [figure-it-out.mp4](../../../public/videos/figure-it-out.mp4) · [figure-it-out-poster.jpg](../../../public/videos/figure-it-out-poster.jpg)
- **Duração medida:** `44.18 s` de narração / `44.17 s` no MP4 (110 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`, fallback `fíguer it áut,` / `isquíma` / `MiniMáx Côude` em `gen_tts.py`)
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
| 0–3,9s | Gancho | 1 | Monitor na praça exibe `40 ROTAS ANTIGAS` com alerta `NENHUM MOLDE SERVE!` e `E AGORA?` | `40 ROTAS ANTIGAS` · `NENHUM MOLDE SERVE!` · `E AGORA?` | Pluck inocente |
| 3,9–14,6s | Problema | 2–3 | Comparativo entre `TELA: TEM VOLTA` (`EXAGERADO TRAVA!`) e `SCHEMA DB` (`BANCO: SEM VOLTA!` / `SCHEMA DB: TRAVOU!` no frame 350) | `IMPROVISO OU TRAVA` → `BANCO: SEM VOLTA!` · `DADO PERDIDO ✖` | Whoosh + batida grave + buzzer |
| 14,6–39,2s | Virada `/figure-it-out` | 4–8 | Na Ponte (`/figure-it-out · SOB MEDIDA`), calibra risco (`1. DONE + CALIBRA RISCO`), cria harness e fatias digitando (`2. TESTE ANTES + FATIAS`), aplica `3. HIPÓTESE + REVERSÃO` e registra limite `parcial` (`4. MODO LOCAL (MCODE)`) | `SKILL FIGURE-IT-OUT` · `1. DONE + CALIBRA RISCO` · `2. TESTE ANTES + FATIAS` · `3. HIPÓTESE + REVERSÃO` · `4. MODO LOCAL (MCODE)` | Whoosh + stamp + key clicks + stamps |
| 39,2–44,2s | Payoff | 9 | No frame 1177, luz dourada + tela verde `PLANO AUDITÁVEL ✓` + pedestal `40 / 40 ✓ / AUDITÁVEL` + selo `PRONTO ✓` entram em uníssono com devs em Z escalonado | `PLANO AUDITÁVEL ✓` · `SEGURO E AUDITÁVEL!` · `40 / 40 ✓ / AUDITÁVEL` · `PRONTO ✓` | Stamp + chime cristalino |

## Look-Check obrigatório antes do render total
- [x] Comparativo visual `TELA: TEM VOLTA` vs `SCHEMA DB` e devs em `Z` (`0.72` / `1.02`) cabem com folga horizontal em `1080×1920` sem cortar rótulos.
- [x] Efeitos `fxBurst` mantidos acima do painel (`[33.52, 3.68]`) sem cobrir texto em `qa_sheet.jpg`.
- [x] Texto `PLANO AUDITÁVEL ✓` e `40 / 40 ✓` bem contrastados para leitura imediata no totem da sala `figure-it-out`.
