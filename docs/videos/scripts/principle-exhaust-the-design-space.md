# principle-exhaust-the-design-space — Compare três antes de casar

- **Skill:** `principle-exhaust-the-design-space`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`43.37 s` · `4.48 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-exhaust-the-design-space.mp4](../../../public/videos/principle-exhaust-the-design-space.mp4) · [principle-exhaust-the-design-space-poster.jpg](../../../public/videos/principle-exhaust-the-design-space-poster.jpg)
- **Duração medida:** `43.37 s` (120 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-exhaust-the-design-space · 3 protótipos lado a lado`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-exhaust-the-design-space compara 2 ou 3 protótipos reais lado a lado antes de decidir o código final.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** o time quer reordenar cards na tela (não sabe se usa alça, arraste inteiro ou botão) ou decidir onde salvar a sessão (memória, arquivo ou banco), e corre o risco de implementar a primeira ideia que apareceu.
- **Regra de ouro da skill (`skills.js`):** construir e comparar 2 ou 3 protótipos lado a lado com evidência prática antes de escolher o desenho final e descartar os outros (usada por `poteto-mode`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Qual o melhor jeito de reordenar esses cartões na tela, ou salvar a sessão sem perder no deploy?
2. Quando o time abraça a primeira ideia que aparece, quase sempre descobre tarde que escolheu errado.
3. Refazer depois no código pronto custa dez vezes mais caro.
4. O princípio exhaust the design space manda explorar as opções antes de casar com uma.
5. Você monta três protótipos rápidos de verdade: alça lateral, cartão inteiro ou botões de subir e descer.
6. Coloca os três lado a lado e testa na prática onde as pessoas erram menos.
7. A escolha vence por evidência visível, e os outros dois vão para o lixo sem pena.
8. Decidir com prova é rápido e evita retrabalho.
9. Nunca escolha sem comparar antes.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5,6s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"REORDENAR CARTÕES NA TELA"` · `"Alça, arraste ou botões?"`) | `QUAL GESTO VENCE?` · `CHUTAR A PRIMEIRA IDEIA?` | Pluck atento |
| 5,6–15,2s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `ESCOLHA ÀS CEGAS` (`leftScreen`) e `SEM COMPARAÇÃO` (`rightScreen`); no frame `245`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `ABRAÇAR A 1ª IDEIA` → `CUSTA 10x MAIS! ✖` (`REFATORA TUDO! ✖` / `RETRABALHO CARO! ✖`) | Whoosh + batida grave + buzzer |
| 15,2–40,3s | Virada `/principle-exhaust-the-design-space` | 4–8 | Em Praça dos Princípios (`/principle-exhaust-the-design-space`), `mainScreen` + `statusScreen` percorrem `EXHAUST DESIGN SPACE`, `1. TRÊS PROTÓTIPOS REAIS`, `2. TESTE LADO A LADO` e `3. VENCE COM PROVA`; no frame `1110` (`step6`) muda para esmeralda `ESCOLHA COM PROVA ✓` | `EXHAUST DESIGN SPACE` · `1. TRÊS PROTÓTIPOS REAIS` · `2. TESTE LADO A LADO` · `3. VENCE COM PROVA` → `ESCOLHA COM PROVA ✓` | Whoosh + stamps + key clicks |
| 40,3–43.37s | Payoff | 9 | No frame `1208` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `MELHOR DESENHO ✓` | `ESCOLHA COM PROVA ✓` · `MELHOR DESENHO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-exhaust-the-design-space` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`ESCOLHA ÀS CEGAS`) e `rightScreen` (`SEM COMPARAÇÃO`) legíveis antes e depois do impacto (`frame 245`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `ESCOLHA COM PROVA ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
