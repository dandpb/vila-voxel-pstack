# reframe — O nome certo abre as buscas certas

- **Skill:** `reframe`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~33–37 s (111 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `reframe · Vocabulário técnico certo do projeto`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /reframe lê o código do projeto para ensinar os termos exatos da área e reescrever a descrição do usuário.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** a pessoa descreve o projeto como "um bot de farm que cuida dos servidores", não encontra nada parecido nas buscas e o agente assume a arquitetura errada por falta do nome técnico correto (`orquestrador de fleet`, `scheduler de jobs` ou `supervisor de containers`).
- **Regra de ouro da skill (`skills.js`):** ler primeiro o código e os arquivos reais do projeto antes de sugerir termos, listar de 8 a 12 termos especialistas com o que cada um nomeia e um sistema real de referência, distinguir significados próximos e reescrever a descrição do usuário com o vocabulário exato.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você descreve seu projeto como um bot que cuida de servidores e não acha nada parecido.
2. Sem o nome técnico da área, até a inteligência artificial entende o problema torto.
3. A skill reframe ensina o vocabulário especialista do que você está construindo.
4. Antes de chutar termos bonitos, ela lê os arquivos e o código do seu repositório.
5. Se houver dois sentidos possíveis, mostra o sinal que separa agendador de tarefas de supervisor de contêineres.
6. Depois entrega uma lista de termos reais com sistemas famosos que usam igual.
7. Por fim, reescreve sua frase com o nome certo, como orquestrador de frota.
8. Com o termo exato, suas buscas e prompts acertam o alvo.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Barra de busca exibe `"bot que cuida de servidor"` e volta vazia com teia de aranha voxel | `0 RESULTADOS` | Erro vazio |
| 5–10s | Problema | 2 | Robô assistente confuso monta desenho errado por não entender o termo informal | `CHUTE ERRADO` | Bipe confuso |
| 10–31s | Virada `/reframe` | 3–7 | Placa `/reframe` escaneia pastas do repo; compara 2 cards (`SCHEDULER` vs `SUPERVISOR`); abre glossário compacto com termos reais e troca etiqueta velha por `ORQUESTRADOR DE FROTA` | `1. LÊ O CÓDIGO` · `2. SEPARA CONCEITOS` · `3. NOME CERTO` | Scan digital + flip de card |
| 31–38s | Payoff | 8 | Nova busca com `ORQUESTRADOR DE FROTA` explode em resultados verdes alinhados e documentação certa | `BUSCA CERTEIRA` | Ding brilhante |

## Look-Check obrigatório antes do render total
- [ ] Barra de pesquisa no Gancho e no Payoff centralizada com margem lateral segura para não cortar o texto digitado em `1080×1920`.
- [ ] Cards comparativos (`SCHEDULER` vs `SUPERVISOR`) legíveis sem encostar um no outro nem nas bordas.
- [ ] Etiqueta `ORQUESTRADOR DE FROTA` destacada em alto contraste para leitura fácil no totem 3D da sala.
