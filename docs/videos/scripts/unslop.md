# unslop — A camada crucial da landscape

- **Skill:** `unslop`
- **Bairro:** Oficina de Código e Texto
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado` (`44.87 s` · `4.34 MB` · `-14.6 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [unslop.mp4](../../../public/videos/unslop.mp4) · [unslop-poster.jpg](../../../public/videos/unslop-poster.jpg)
- **Duração medida:** `44.88 s` de narração / `44.87 s` no MP4 (114 palavras TTS, `pt-BR-AntonioNeural` `+8%`, fallback `ân-slóp` / `lênd-squeipe` em `gen_tts.py`)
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
| 0–5,7s | Gancho | 1 | Card violeta flutuante na praça com clichês de IA e personagem convencido apontando | `TEXTO DE IA` · `“Ótima pergunta!”` · `serve como camada crucial` · `— landscape moderna` | Pluck inocente |
| 5,7–16,9s | Problema | 2–3 | Na mesa, coluna `ENFEITES VAZIOS` (`ROBOZÃO 100%`) e coluna `PARÁGRAFO` viram alerta vermelho ao receber carimbo no frame 380 | `TEXTO COM CARA DE ROBÔ` → `CARIMBO: TEXTO DE IA!` · `LEITOR PULOU! ✖` | Whoosh + carimbo grave + buzzer |
| 16,9–36,0s | Virada `/unslop` | 4–7 | Na oficina `/unslop · OFICINA DE TEXTO`, painel executa 3 cortes enquanto pedestal exibe `6 LINHAS / RUÍDO IA!`: corta elogios, troca jargão por linguagem do time e substitui `—` por `.` + ganho numérico | `SKILL UNSLOP` · `1. CORTA ELOGIO` · `2. PALAVRA DIRETA` · `3. TROCA — POR .` | Whoosh + stamp + cliques limpos |
| 36,0–44,9s | Payoff | 8–9 | No frame 1079, luz clara + tela verde + pedestal `2 LINHAS / DIRETO ✓` trocam juntos sem atraso; no ato final cai selo `PRONTO ✓` acima do pedestal com os dois devs em Z escalonado | `TEXTO LIMPO ✓` · `SEM FUMAÇA. SÓ O FATO.` · `2 LINHAS / DIRETO ✓` · `PRONTO ✓` | Stamp + chime cristalino |

## Look-Check obrigatório antes do render total
- [x] Texto antes/depois exibido em cards grandes e curtos, com margem folgada nas bordas em `1080×1920`.
- [x] Coluna `ENFEITES VAZIOS` elevada e dev posicionado em `x = -1.32` sem oclusão na cena 2, e devs escalonados em `Z` (`0.72` / `1.02`) abaixo do pedestal no payoff.
- [x] Virada de tela, pedestal, pose e iluminação sincronizada exatamente no frame `1079`, com alto contraste verde esmeralda sobre o fundo violeta da oficina (`#8f7bd9`).
