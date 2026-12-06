# reframe — O nome certo abre as buscas certas

- **Skill:** `reframe`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`41.27 s` · `4.11 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [reframe.mp4](../../../public/videos/reframe.mp4) · [reframe-poster.jpg](../../../public/videos/reframe-poster.jpg)
- **Duração medida:** `41.27 s` (111 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,9s | Gancho | 1 | Monitor na praça exibe `0 RESULTADOS!` (`"BOT QUE CUIDA DE SERVIDOR"` · `Busca volta vazia na hora` · `QUAL É O NOME TÉCNICO?`) | `0 RESULTADOS!` · `QUAL É O NOME TÉCNICO?` | Pluck atento |
| 4,9–10,2s | Problema | 2 | No escritório, `TERMO INFORMAL` e `CHUTE NO ESCURO` viram alarme vermelho no frame 219 (`ARQUITETURA ERRADA! ✖` / `DESENHO TORTO! ✖`) | `SEM VOCABULÁRIO DA ÁREA` → `IA ENTENDE TORTO! ✖` | Whoosh + batida grave + buzzer |
| 10,2–31,6s | Virada `/reframe` | 3–6 | Na Casa de Explicação (`/reframe`), exibe `SKILL /REFRAME`, `1. LÊ ARQUIVOS E CÓDIGO`, `2. SEPARA SENTIDOS PRÓXIMOS` (`Agendador vs Supervisor`) e `3. GLOSSÁRIO + NOME CERTO` (`"Orquestrador de frota" ✓`) | `1. LÊ ARQUIVOS E CÓDIGO` · `2. SEPARA SENTIDOS PRÓXIMOS` · `3. GLOSSÁRIO + NOME CERTO` | Whoosh + stamps + key clicks |
| 31,6–41,3s | Payoff | 7–8 | No frame 947 vira esmeralda `BUSCA CERTEIRA ✓`; no frame 1102 luz dourada e selo `PRONTO ✓` | `BUSCA CERTEIRA ✓` · `NOME EXATO ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Telas `TERMO INFORMAL` e `CHUTE NO ESCURO` centralizadas com margem folgada em `1080×1920`.
- [x] Cards `Agendador vs Supervisor` e `"Orquestrador de frota" ✓` legíveis sem colisão.
- [x] Painel final `BUSCA CERTEIRA ✓` e totem `PRONTO ✓` nítidos na miniatura da sala.
