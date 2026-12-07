# principle-type-system-discipline — O compilador barra antes do bug

- **Skill:** `principle-type-system-discipline`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`44.10 s` · `4.51 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-type-system-discipline.mp4](../../../public/videos/principle-type-system-discipline.mp4) · [principle-type-system-discipline-poster.jpg](../../../public/videos/principle-type-system-discipline-poster.jpg)
- **Duração medida:** `44.10 s` (111 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,4s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"focusAgent(userId: string)"` · `"Aceitou UserId sem reclamar"`) | `ID TROCADO PASSOU!` · `POR QUE NINGUÉM AVISOU?` | Pluck atento |
| 4,4–15,5s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `CRACHÁS IGUAIS` (`leftScreen`) e `SEM CHECK NA BORDA` (`rightScreen`); no frame `202`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `TUDO É STRING GENÉRICA` → `QUEBRA EM PRODUÇÃO! ✖` (`PORTA ZERO! ✖` / `FALHA EM RUNTIME! ✖`) | Whoosh + batida grave + buzzer |
| 15,5–39,5s | Virada `/principle-type-system-discipline` | 4–8 | Em Praça dos Princípios (`/principle-type-system-discipline`), `mainScreen` + `statusScreen` percorrem `TYPE SYSTEM DISCIPLINE`, `1. TIPOS MARCADOS`, `2. PORTARIA NA BORDA` e `3. BARRA NO COMPILADOR`; no frame `1066` (`step6`) muda para esmeralda `COMPILADOR DE GUARDA ✓` | `TYPE SYSTEM DISCIPLINE` · `1. TIPOS MARCADOS` · `2. PORTARIA NA BORDA` · `3. BARRA NO COMPILADOR` → `COMPILADOR DE GUARDA ✓` | Whoosh + stamps + key clicks |
| 39,5–44.10s | Payoff | 9 | No frame `1186` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `COMPILOU, TÁ SEGURO ✓` | `COMPILADOR DE GUARDA ✓` · `COMPILOU, TÁ SEGURO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-type-system-discipline` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`CRACHÁS IGUAIS`) e `rightScreen` (`SEM CHECK NA BORDA`) legíveis antes e depois do impacto (`frame 202`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `COMPILADOR DE GUARDA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
