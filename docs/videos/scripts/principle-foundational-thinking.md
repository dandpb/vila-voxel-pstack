# principle-foundational-thinking — Tipos e dados antes da lógica

- **Skill:** `principle-foundational-thinking`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~34–40 s (112 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-foundational-thinking · Estrutura antes da lógica`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-foundational-thinking escolhe estruturas e tipos centrais pelo caminho dominante antes de escrever código.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** a listagem filtra pedidos por cliente e data, enquanto o detalhe lê por id, mas o time guarda tudo em listas soltas e varre em memória; em outro caso, dois workers escrevem no mesmo cache e a tentação é enfiar um lock.
- **Regra de ouro da skill (`skills.js`):** definir os tipos e as estruturas centrais antes da lógica, escolhendo pelo caminho de acesso dominante e decidindo o que vem primeiro (chamada por `poteto-mode` e `figure-it-out`).

## Texto falado (`script.txt` — 1 frase por linha)
1. A tela precisa filtrar pedidos por cliente e data bem rápido.
2. Mas o time jogou tudo numa lista gigante e varre o array inteiro a cada clique.
3. Pior ainda quando dois processos dividem o mesmo cache e alguém corre para colocar uma trava.
4. É assim que nasce código lento e cheio de remendo.
5. O princípio foundational thinking inverte essa ordem antes da primeira linha de lógica.
6. Primeiro, você mapeia o caminho que mais importa no sistema.
7. Depois, cria um mapa por cliente já ordenado por data, ou isola um cache para cada processo.
8. A lista completa fica guardada só para exportar relatórios.
9. Acertou a estrutura na base? A lógica inteira fica simples.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Card `PEDIDOS` recebe clique rápido de filtro por cliente e data | `FILTRO LENTO?` | Clique seco |
| 4–14s | Problema | 2–4 | Esteira 3D despeja caixas numa lista única interminável enquanto uma lupa varre caixa por caixa; ao lado em profundidade `Z`, dois robôs trombam no mesmo baú de cache e colocam um cadeado torto | `VARRE TUDO` · `TRAVA TORTA` | Zumbido lento + batida |
| 14–29s | Virada `/principle-foundational-thinking` | 5–8 | Placa `/principle-foundational-thinking` organiza a cena: gaveteiro etiquetado por cliente ordenado por data substitui a esteira; cada robô ganha seu próprio baú isolado; lista bruta vai para a prateleira `RELATÓRIO` | `1. ACESSO DOMINANTE` · `2. MAPA POR CLIENTE` · `3. CACHE ISOLADO` | Carimbo + encaixe limpo |
| 29–36s | Payoff | 9 | Lupa vai direto à gaveta certa em um salto e código de lógica aparece curto e verde ao redor da base sólida | `BASE CERTA PRIMEIRO` | Sino verde |

## Look-Check obrigatório antes do render total
- [ ] A lista interminável e os dois robôs em `Z` escalonado cabem nas margens laterais sem cortar braços ou etiquetas em `1080×1920`.
- [ ] O cadeado torto no baú de cache não encobre o texto `TRAVA TORTA`.
- [ ] Rótulos `MAPA POR CLIENTE` e `RELATÓRIO` legíveis em `720×1280` e no totem da Praça dos Princípios.
