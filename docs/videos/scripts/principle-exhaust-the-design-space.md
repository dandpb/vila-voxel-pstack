# principle-exhaust-the-design-space — Compare três antes de casar

- **Skill:** `principle-exhaust-the-design-space`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–40 s (120 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Mão voxel segura cartão suspenso sobre três caminhos apagados | `QUAL GESTO VENCE?` | Pop curioso |
| 4–14s | Problema | 2–3 | Dev escolhe às cegas o primeiro cartão com venda nos olhos e ergue um prédio torto que desaba em retrabalho | `PRIMEIRA IDEIA = RISCO` | Tijolos caindo |
| 14–29s | Virada `/principle-exhaust-the-design-space` | 4–7 | Placa `/principle-exhaust-the-design-space` abre bancada com 3 mini-telas empilhadas verticalmente (`A: ALÇA`, `B: ARRASTE`, `C: BOTÃO`); mão testa as 3 e um placar de erros marca `A: 1 erro`, `B: 5 erros`, `C: 0 erros`; opções `A` e `B` deslizam para a lixeira | `1. 3 PROTÓTIPOS` · `2. TESTE LADO A LADO` · `3. VENCE COM PROVA` | Cliques de teste + descarte |
| 29–36s | Payoff | 8–9 | Opção `C` brilha verde e se expande limpa para o produto final sem dúvida nem retrabalho | `ESCOLHA COM EVIDÊNCIA` | Sino verde |

## Look-Check obrigatório antes do render total
- [ ] As 3 mini-telas (`A: ALÇA`, `B: ARRASTE`, `C: BOTÃO`) dispostas em coluna ou leque vertical cabem inteiras sem cortar em `1080×1920`.
- [ ] O placar de erros fica ao lado/acima de cada mini-tela sem ser encoberto pela mão voxel.
- [ ] Texto `VENCE COM PROVA` legível tanto em `720×1280` quanto no totem da sala.
