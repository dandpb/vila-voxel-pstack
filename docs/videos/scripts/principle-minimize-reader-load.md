# principle-minimize-reader-load — Menos saltos para quem lê

- **Skill:** `principle-minimize-reader-load`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`44.67 s` · `4.60 MB` · `-14.4 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-minimize-reader-load.mp4](../../../public/videos/principle-minimize-reader-load.mp4) · [principle-minimize-reader-load-poster.jpg](../../../public/videos/principle-minimize-reader-load-poster.jpg)
- **Duração medida:** `44.67 s` (122 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-minimize-reader-load · Leitura direta no código`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-minimize-reader-load corta wrappers intermediários e estado global escondido para acelerar a leitura.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** `billing.ts` chama `formatInvoice()`, que tem um único chamador e só repassa o dado para `fmt()` em `utils.ts`; ou `cache.ts` guarda um `Map` global no módulo e obriga todo chamador a lembrar de invalidar.
- **Regra de ouro da skill (`skills.js`):** cortar camadas intermediárias inúteis e estado escondido para que quem lê o código encontre a resposta rápido, em um lugar só (usada por `poteto-mode`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Você só queria descobrir como o sistema formata uma fatura.
2. Abre o arquivo de cobrança, pula para uma função intermediária e cai num utilitário escondido lá na frente.
3. No meio do caminho ainda descobre um cache global que todo mundo precisa lembrar de limpar!
4. É tanto salto de aba que quem lê perde minutos para responder uma pergunta simples.
5. O princípio minimize reader load corta essas voltas para aliviar a cabeça de quem lê.
6. Se uma função só repassa para outra e tem um único dono, você chama direto.
7. E já apaga aquele atalho inútil do caminho.
8. O estado escondido vai morar com quem realmente usa, morrendo junto com ele.
9. Menos camadas, menos memória ocupada na leitura.
10. Código claro responde de primeira.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–3,5s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"COMO FORMATA A FATURA?"` · `"Pula de arquivo em arquivo"`) | `CADÊ A REGRA?` · `POR QUE TANTO SALTO?` | Pluck atento |
| 3,5–20,1s | Problema | 2–4 | No escritório (`stage2`), `devB` diante dos painéis `3 TRAMPOLINS` (`leftScreen`) e `ESTADO ESCONDIDO` (`rightScreen`); no frame `191`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `SALTOS + CACHE GLOBAL` → `LEITURA EXAUSTIVA! ✖` (`PERDEU MINUTOS! ✖` / `CABEÇA LOTADA! ✖`) | Whoosh + batida grave + buzzer |
| 20,1–41,7s | Virada `/principle-minimize-reader-load` | 5–9 | Em Praça dos Princípios (`/principle-minimize-reader-load`), `mainScreen` + `statusScreen` percorrem `MINIMIZE READER LOAD`, `1. CORTA REPASSE INÚTIL`, `2. APAGA O ATALHO` e `3. LOCALIZA O ESTADO`; no frame `1140` (`step6`) muda para esmeralda `RESPOSTA DIRETA ✓` | `MINIMIZE READER LOAD` · `1. CORTA REPASSE INÚTIL` · `2. APAGA O ATALHO` · `3. LOCALIZA O ESTADO` → `RESPOSTA DIRETA ✓` | Whoosh + stamps + key clicks |
| 41,7–44.67s | Payoff | 10 | No frame `1251` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `LEITURA LEVE ✓` | `RESPOSTA DIRETA ✓` · `LEITURA LEVE ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-minimize-reader-load` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`3 TRAMPOLINS`) e `rightScreen` (`ESTADO ESCONDIDO`) legíveis antes e depois do impacto (`frame 191`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `RESPOSTA DIRETA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
