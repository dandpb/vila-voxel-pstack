# principle-fix-root-causes — Trata a origem, não a febre

- **Skill:** `principle-fix-root-causes`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`44.53 s` · `4.50 MB` · `-14.0 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-fix-root-causes.mp4](../../../public/videos/principle-fix-root-causes.mp4) · [principle-fix-root-causes-poster.jpg](../../../public/videos/principle-fix-root-causes-poster.jpg)
- **Duração medida:** `44.53 s` (122 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-fix-root-causes · Corrige na origem`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-fix-root-causes rastreia o erro até o primeiro ponto de falha em vez de mascarar sintomas.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** quando o arquivo de configuração não existe, o import devolve uma lista vazia `[]` e o servidor sobe quebrado em silêncio; ou um erro `off-by-one` na paginação recebe só um `if` na listagem, enquanto outro laço igual continua quebrando.
- **Regra de ouro da skill (`skills.js`):** rastrear o sintoma até o primeiro erro legítimo do sistema, falhar alto na origem e corrigir o padrão em todos os pontos afetados (usada por `poteto-mode` e `no-comments`).

## Texto falado (`script.txt` — 1 frase por linha)
1. O servidor subiu sem erro nenhum, mas toda tela do sistema veio vazia!
2. O arquivo de configuração tinha sumido, e o import devolveu uma lista vazia para disfarçar o problema.
3. Colocar um curativo lá na tela final só esconde a doença enquanto o sistema continua doente.
4. O princípio fix root causes faz você rastrear o sintoma até o primeiro ponto em que tudo desandou.
5. Primeiro, reproduz a falha e pergunta se aquele estado silencioso faz algum sentido.
6. Não faz: o import precisa gritar na origem quando o arquivo falta.
7. E se o erro era de paginação, você busca todos os laços parecidos e corrige o padrão inteiro.
8. Acabou o mistério e acabou o bug repetido.
9. Consertou a raiz? O sintoma some sozinho.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,7s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"SERVIDOR SUBIU SEM ERRO"` · `"Mas nenhuma tela tem dado"`) | `TUDO VAZIO?!` · `ONDE SUMIU O PROBLEMA?` | Pluck atento |
| 4,7–16,1s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `CONFIG SUMIU = []` (`leftScreen`) e `CURATIVO NA PONTA` (`rightScreen`); no frame `222`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `DISFARÇOU NA ORIGEM` → `SINTOMA MASCARADO! ✖` (`SUBIU QUEBRADO! ✖` / `MISTÉRIO ETERNO! ✖`) | Whoosh + batida grave + buzzer |
| 16,1–40,1s | Virada `/principle-fix-root-causes` | 4–8 | Em Praça dos Princípios (`/principle-fix-root-causes`), `mainScreen` + `statusScreen` percorrem `FIX ROOT CAUSES`, `1. SEGUE ATÉ A ORIGEM`, `2. GRITA NA ORIGEM` e `3. CORRIGE TODOS OS PARES`; no frame `1110` (`step6`) muda para esmeralda `RAIZ CONSERTADA ✓` | `FIX ROOT CAUSES` · `1. SEGUE ATÉ A ORIGEM` · `2. GRITA NA ORIGEM` · `3. CORRIGE TODOS OS PARES` → `RAIZ CONSERTADA ✓` | Whoosh + stamps + key clicks |
| 40,1–44.53s | Payoff | 9 | No frame `1202` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `SISTEMA SÃO ✓` | `RAIZ CONSERTADA ✓` · `SISTEMA SÃO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-fix-root-causes` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`CONFIG SUMIU = []`) e `rightScreen` (`CURATIVO NA PONTA`) legíveis antes e depois do impacto (`frame 222`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `RAIZ CONSERTADA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
