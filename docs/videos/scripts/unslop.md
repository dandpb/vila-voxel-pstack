# unslop — A camada crucial da landscape

- **Skill:** `unslop`
- **Bairro:** Oficina de Código e Texto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~34–38 s (109 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `unslop · Tira a cara de IA do texto`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /unslop remove jargão vazio, elogio de robô e travessões em excesso mantendo o sentido real do texto.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um README e uma resposta técnica chegam cheios de clichês de IA (*"Ótima pergunta!"*, *"camada crucial para a landscape"*, *"serve como"*, lista genérica de 3 benefícios, travessões e *"espero que ajude"*).
- **Regra de ouro da skill (`skills.js`):** remover marcas artificiais de escrita de IA mantendo exatamente o significado, os números reais e o tom direto.

## Texto falado (`script.txt` — 1 frase por linha)
1. Ótima pergunta! Nosso cache serve como uma camada crucial na landscape moderna...
2. Para tudo! Esse texto tem cara de robô a quilômetros de distância.
3. Enfeite vazio, travessão sobrando e elogio automático fazem o leitor pular o parágrafo inteiro.
4. A skill unslop limpa a prosa sem apagar o que importa.
5. Primeiro, corta a abertura de elogio e a despedida padrão de espero que ajude.
6. Troca o vocabulário pomposo pela palavra direta que você usaria falando com o time.
7. Muda serve como para é, troca o travessão por ponto e deixa só o número que prova o ganho.
8. O sentido continua inteiro, agora em duas linhas claras.
9. Menos fumaça de IA, mais fato direto no ponto!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Personagem robótico de gravata lê um pergaminho brilhante cheio de confete roxo `"ÓTIMA PERGUNTA! CAMADA CRUCIAL — LANDSCAPE"` | `"CAMADA CRUCIAL — LANDSCAPE"` | Voz pomposa + brilho falso |
| 4–12s | Problema | 2–3 | Dev ao lado fecha o olho cansado enquanto balões de `"ESPERO QUE AJUDE"` e travessões `— — —` entopem a mesa | `CARIMBO: TEXTO DE IA` | Carimbo seco + suspiro |
| 12–29s | Virada `/unslop` | 4–7 | Tesoura/aspirador roxo do `/unslop` suga `"Ótima pergunta"`, substitui `"serve como"` → `"é"`, troca `—` por `.` e enxuga o bloco de 6 linhas para 2 linhas reais (`"O cache guarda consultas por 60s e corta 40% das idas ao banco."`) | `CORTA ELOGIO` · `TROCA — POR .` · `DEIXA O FATO` | Zíper/corte limpo + pop de limpeza |
| 29–36s | Payoff | 8–9 | Cartão final minimalista branco/verde com o parágrafo limpo; dev sorri e aperta joinha | `SEM FUMAÇA. SÓ O FATO.` | Ding cristalino |

## Look-Check obrigatório antes do render total
- [ ] Texto antes/depois exibido em cards grandes e curtos (não tentar mostrar um README inteiro em fonte microscópica).
- [ ] Balões `"ESPERO QUE AJUDE"` posicionados atrás/acima da mesa para não colidir com o personagem dev na cena 2.
- [ ] Garantir alto contraste entre o fundo violeta da oficina (`#8f7bd9`) e o texto limpo final.
