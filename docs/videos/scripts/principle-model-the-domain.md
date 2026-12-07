# principle-model-the-domain — Um estado só, sem quatro booleanos

- **Skill:** `principle-model-the-domain`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`43.33 s` · `4.47 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [principle-model-the-domain.mp4](../../../public/videos/principle-model-the-domain.mp4) · [principle-model-the-domain-poster.jpg](../../../public/videos/principle-model-the-domain-poster.jpg)
- **Duração medida:** `43.33 s` (116 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-model-the-domain · Dados no lugar de if/else`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-model-the-domain troca booleanos soltos e condicionais espalhadas por uma única estrutura de dados.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um pedido carrega quatro booleanos (`pago`, `cancelado`, `enviado`, `reembolsado`), permitindo combinações impossíveis e espalhando `if/else` por toda função; ou rotas repetidas em `if/else` entre `api/routes.ts` e `api/admin.ts`.
- **Regra de ouro da skill (`skills.js`):** colocar o domínio em uma estrutura de dados (união discriminada ou registro nomeado) em vez de espalhar condicionais pelos arquivos (usada por `poteto-mode`).

## Texto falado (`script.txt` — 1 frase por linha)
1. Olha esse pedido que está pago, cancelado e enviado ao mesmo tempo!
2. Isso acontece quando o sistema usa quatro chaves soltas de sim ou não para o mesmo status.
3. Aí cada arquivo precisa conferir todas as combinações e sempre escapa um caso absurdo.
4. O princípio model the domain resolve isso mudando onde a regra mora.
5. Em vez de espalhar condicionais pelos arquivos, você coloca o domínio dentro da própria estrutura de dados.
6. Os quatro booleanos viram um campo de tipo único, com apenas um estado válido por vez.
7. E rotas duplicadas viram um catálogo nomeado em um lugar só.
8. As checagens repetidas somem do código na hora.
9. Modelou bem os dados? O bug impossível nem nasce.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,3s | Gancho | 1 | Palco: `devA` ao lado da tela `hookScreen` (`"PEDIDO COM 3 SELOS ACESOS"` · `"Pago + Cancelado + Enviado"`) | `PAGO E CANCELADO?` · `COMO ISSO É POSSÍVEL?` | Pluck atento |
| 4,3–15,1s | Problema | 2–3 | No escritório (`stage2`), `devB` diante dos painéis `CHAVES DE SIM OU NÃO` (`leftScreen`) e `IFS ESPALHADOS` (`rightScreen`); no frame `202`, impacto dispara alerta vermelho (`bang`, gota, tremor) | `4 BOOLEANOS SOLTOS` → `ESTADOS IMPOSSÍVEIS! ✖` (`ESTADO ABSURDO! ✖` / `CAOS NO DOMÍNIO! ✖`) | Whoosh + batida grave + buzzer |
| 15,1–38,4s | Virada `/principle-model-the-domain` | 4–8 | Em Praça dos Princípios (`/principle-model-the-domain`), `mainScreen` + `statusScreen` percorrem `MODEL THE DOMAIN`, `1. DADOS EM VEZ DE IF`, `2. TIPO ÚNICO DE STATUS` e `3. CATÁLOGO DE ROTAS`; no frame `1052` (`step6`) muda para esmeralda `DADO CERTO, ZERO CAOS ✓` | `MODEL THE DOMAIN` · `1. DADOS EM VEZ DE IF` · `2. TIPO ÚNICO DE STATUS` · `3. CATÁLOGO DE ROTAS` → `DADO CERTO, ZERO CAOS ✓` | Whoosh + stamps + key clicks |
| 38,4–43.33s | Payoff | 9 | No frame `1153` entra luz dourada, selo `PRONTO ✓` e dupla `devA` + `devB` sorrindo (`fxCheck` + burst dourado) com `DOMÍNIO MODELADO ✓` | `DADO CERTO, ZERO CAOS ✓` · `DOMÍNIO MODELADO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Placa superior `/principle-model-the-domain` e cartões de abertura/problema cabem sem corte nem sobreposição em `1080×1920` (`look_sheet.jpg` e `qa_sheet.jpg`).
- [x] Telas `leftScreen` (`CHAVES DE SIM OU NÃO`) e `rightScreen` (`IFS ESPALHADOS`) legíveis antes e depois do impacto (`frame 202`) sem cobrir `devB`.
- [x] Palco `Praça dos Princípios` (`#e0a33e`), pedestal `statusScreen`, painel final `DADO CERTO, ZERO CAOS ✓` e selo `PRONTO ✓` legíveis no poster `540×960` e no totem 3D da sala.
