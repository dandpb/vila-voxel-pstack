# principle-sequence-verifiable-units — Um degrau verde por vez

- **Skill:** `principle-sequence-verifiable-units`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 1 rodada)` (`42.33 s` · `4.44 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-sequence-verifiable-units.mp4](../../../public/videos/principle-sequence-verifiable-units.mp4) · [principle-sequence-verifiable-units-poster.jpg](../../../public/videos/principle-sequence-verifiable-units-poster.jpg)
- **Duração medida:** `42.33 s` (113 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-sequence-verifiable-units · Um degrau verde`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-sequence-verifiable-units quebra lotes grandes em unidades verificáveis, avançando apenas com a anterior verde.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** renomear 12 campos de `user` para `account` de uma só vez atravessa o repositório inteiro e transforma um erro pequeno numa pilha de falhas impossível de isolar; em bugs de cálculo (como arredondamento de frete), entregar a correção sem o teste falhando antes esconde a prova.
- **Regra de ouro da skill (`skills.js`):** quebrar o trabalho em unidades verificáveis e só avançar para a próxima unidade quando a anterior estiver verde.

## Texto falado (`script.txt` — 1 frase por linha)
1. Bora renomear doze arquivos de uma vez? Parece rápido até tudo quebrar junto!
2. Quando o dev edita o repositório inteiro num pacote só, ninguém descobre onde a bomba explodiu.
3. O build fica vermelho e você perde a tarde caçando agulha no palheiro.
4. O princípio sequence verifiable units corta essa pressa pela raiz.
5. Primeiro, você muda um único arquivo e roda o typecheck na hora.
6. Só depois do sinal verde é que você avança para o próximo degrau.
7. Em bug de cálculo, primeiro entrega o teste falhando e só depois o conserto.
8. Cada unidade vira um commit limpo que passa sozinho no servidor.
9. Deu erro no caminho? O culpado é sempre o último passo!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,6s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"RENOMEAR USER -> ACCOUNT"` · `"Mexe no repo inteiro junto"`) | `12 DE UMA VEZ?` · `COMO ACHAM A BOMBA?` | Pluck atento |
| 5,6–15,5s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `CAIXAS ENTUPIDAS` (`leftScreen`) e `SEM PASSO VERDE` (`rightScreen`); no frame `244`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `EDITA TUDO NUM PACOTE SÓ` → `TUDO VERMELHO! ✖` (`PERDEU A TARDE! ✖` / `IMPOSSÍVEL ISOLAR! ✖`) | Whoosh + batida grave + buzzer |
| 15,5–37,2s | Virada `/principle-sequence-verifiable-units` | 4–8 | Em Bairro da Execução (`/principle-sequence-verifiable-units`), `mainScreen` + `statusScreen` percorrem `VERIFIABLE UNITS`, `1. UM ARQUIVO POR VEZ`, `2. DEGRAU VERDE ANTES` e `3. TESTE VERMELHO -> VERDE`; no frame `996` (`step6`) muda para esmeralda `ERRO ISOLADO NA HORA ✓` | `VERIFIABLE UNITS` · `1. UM ARQUIVO POR VEZ` · `2. DEGRAU VERDE ANTES` · `3. TESTE VERMELHO -> VERDE` → `ERRO ISOLADO NA HORA ✓` | Whoosh + stamps + key clicks |
| 37,2–42.33s | Payoff | 9 | No frame `1115` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `PASSO A PASSO ✓` | `ERRO ISOLADO NA HORA ✓` · `PASSO A PASSO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-sequence-verifiable-units` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`CAIXAS ENTUPIDAS`) e `rightScreen` (`SEM PASSO VERDE`) legíveis antes e depois do impacto (`frame 244`) sem cobrir `devB`.
- [x] Palco `Bairro da Execução` (`#5b9bd5`), pedestal `statusScreen`, painel final `ERRO ISOLADO NA HORA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
