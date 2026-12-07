# create-formal-verification-skill — Quando um teste comum não pega corrida de dados

- **Skill:** `create-formal-verification-skill`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.5/10 · 1 rodada)` (`44.39 s` · `4.26 MB` · `-14.1 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [create-formal-verification-skill.mp4](../../../public/videos/create-formal-verification-skill.mp4) · [create-formal-verification-skill-poster.jpg](../../../public/videos/create-formal-verification-skill-poster.jpg)
- **Duração medida:** `44.39 s` (125 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`, ajuste fino `1.05x`)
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
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,9s | Gancho | 1 | Monitor na praça exibe `COBRANÇA DUPLA!` (`NO PC PASSOU VERDE...` · `2 robôs no mesmo JOB 42` · `E EM CONCORRÊNCIA?`) | `COBRANÇA DUPLA!` · `NO PC PASSOU VERDE...` | Pluck atento |
| 4,9–9,9s | Problema | 2 | No escritório, `UM TRILHO POR VEZ` e `10 CRUZAMENTOS` viram alarme vermelho no frame 215 (`COBROU 2X AO VIVO! ✖` / `COLISÃO CRÍTICA! ✖`) | `TESTE COMUM VÊ 1 CAMINHO` → `CORRIDA ESCAPA! ✖` | Whoosh + batida grave + buzzer |
| 9,9–40,1s | Virada `/create-formal-verification-skill` | 3–8 | No Laboratório (`/create-formal-verification-skill`), exibe `FORMAL VERIFICATION`, `1. TODAS AS COMBINAÇÕES`, `2. REGRA SAGRADA` (`1 ROBÔ POR JOB`), `3. QUEBRA DESCARTÁVEL` e em `30,7s` o card âmbar `PARCIAL: TOOLCHAIN` (`Java + TLC ou Lean 4` + commit provado) | `1. TODAS AS COMBINAÇÕES` · `2. REGRA SAGRADA` · `3. QUEBRA DESCARTÁVEL` · `PARCIAL: TOOLCHAIN` | Whoosh + stamps + key clicks |
| 40,1–44,4s | Payoff | 9 | No frame 1203 vira esmeralda `INVARIANTES PROVADOS ✓` com luz dourada e selo `PRONTO ✓` | `INVARIANTES PROVADOS ✓` · `ZERO CORRIDA DE DADOS ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Telas `UM TRILHO POR VEZ` e `10 CRUZAMENTOS` alinhadas sem encostar nas bordas de `1080×1920`.
- [x] Cards `2. REGRA SAGRADA`, `3. QUEBRA DESCARTÁVEL` e `PARCIAL: TOOLCHAIN` com alto contraste e zero sobreposição.
- [x] Painel final `INVARIANTES PROVADOS ✓` e totem `PRONTO ✓` legíveis na miniatura da sala.
