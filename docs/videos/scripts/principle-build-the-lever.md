# principle-build-the-lever — A alavanca antes do braço

- **Skill:** `principle-build-the-lever`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 1 rodada)` (`43.07 s` · `4.45 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-build-the-lever.mp4](../../../public/videos/principle-build-the-lever.mp4) · [principle-build-the-lever-poster.jpg](../../../public/videos/principle-build-the-lever-poster.jpg)
- **Duração medida:** `43.07 s` (124 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-build-the-lever · Crie o script, não edite na mão`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-build-the-lever substitui dezenas de edições manuais repetitivas por um codemod ou gerador reutilizável.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** trocar `formatMoney` por `formatBRL` em 40 chamadas espalhadas por 5 arquivos (ou padronizar cabeçalhos YAML de dezenas de `SKILL.md`) manualmente gera fadiga, erros de digitação e trabalho impossível de repetir na revisão.
- **Regra de ouro da skill (`skills.js`):** construir a ferramenta (codemod, script, gerador) que executa e repete o trabalho de forma verificável, em vez de fazer tudo na mão.

## Texto falado (`script.txt` — 1 frase por linha)
1. Quarenta chamadas para trocar na mão. O dev já estala os dedos e abre o primeiro arquivo!
2. Na décima troca o olho cansa, na vigésima escapa um bug e na trigésima o copy cola errado.
3. Trabalho repetitivo à mão é fábrica de erro bobo e perda de tempo.
4. O princípio build the lever manda construir a alavanca antes de puxar o peso.
5. Primeiro, você altera um único caso na mão e valida que compila.
6. Depois, escreve um script ou codemod que migra as outras trinta e nove chamadas.
7. Roda de novo sobre o primeiro arquivo para provar que nada muda duas vezes.
8. A ferramenta vai junto no diff para o revisor rodar também.
9. Não carregue pedra no braço: faça a máquina trabalhar por você!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,7s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"formatMoney -> formatBRL"` · `"Espalhadas por 5 arquivos"`) | `40 TROCAS NA MÃO?` · `ATÉ QUANDO O OLHO AGUENTA?` | Pluck atento |
| 5,7–15,7s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `EDITANDO NA MÃO` (`leftScreen`) e `SEM FERRAMENTA` (`rightScreen`); no frame `250`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `TRABALHO MANUAL REPETITIVO` → `FADIGA = BUG BOBO! ✖` (`ERRO NO BLOCO 24! ✖` / `FÁBRICA DE ERRO! ✖`) | Whoosh + batida grave + buzzer |
| 15,7–38,3s | Virada `/principle-build-the-lever` | 4–8 | Em Bairro da Execução (`/principle-build-the-lever`), `mainScreen` + `statusScreen` percorrem `BUILD THE LEVER`, `1. VALIDA 1 CASO ANTES`, `2. CRIA SCRIPT OU CODEMOD` e `3. PROVA 2X + NO DIFF`; no frame `1037` (`step6`) muda para esmeralda `MÁQUINA FAZ O PESO ✓` | `BUILD THE LEVER` · `1. VALIDA 1 CASO ANTES` · `2. CRIA SCRIPT OU CODEMOD` · `3. PROVA 2X + NO DIFF` → `MÁQUINA FAZ O PESO ✓` | Whoosh + stamps + key clicks |
| 38,3–43.07s | Payoff | 9 | No frame `1148` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `ALAVANCA PRONTA ✓` | `MÁQUINA FAZ O PESO ✓` · `ALAVANCA PRONTA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-build-the-lever` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`EDITANDO NA MÃO`) e `rightScreen` (`SEM FERRAMENTA`) legíveis antes e depois do impacto (`frame 250`) sem cobrir `devB`.
- [x] Palco `Bairro da Execução` (`#5b9bd5`), pedestal `statusScreen`, painel final `MÁQUINA FAZ O PESO ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
