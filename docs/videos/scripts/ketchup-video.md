# ketchup-video — Quando o resumo precisa virar vídeo curto

- **Skill:** `ketchup-video`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~34–38 s (114 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `ketchup-video · Resumo em vídeo de slides`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /ketchup-video transforma resumos longos em slides visuais com legenda, respeitando a necessidade de ffmpeg instalado.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** um incidente de login durou duas horas e o resumo em texto ficou longo demais; o usuário pediu atualização em vídeo, mas se o ambiente não tiver `ffmpeg`, prometer MP4 pronto resultaria em arquivo quebrado.
- **Regra de ouro da skill (`skills.js`):** definir uma única frase principal para o usuário levar, montar no máximo 10 slides reutilizando e evoluindo a mesma imagem, queimar legendas legíveis no rodapé do MP4, e checar antes se o renderizador (`ffmpeg`) existe — se faltar, avisar em uma linha e entregar as decisões pendentes + slides como imagens.
- **Limitação a respeitar (`parcial`):** exige renderizar MP4 com legendas queimadas via `ffmpeg`, ferramenta que não vem pronta por padrão no MiniMax Code.

## Texto falado (`script.txt` — 1 frase por linha)
1. Um incidente no login durou duas horas e o resumo ficou grande demais para ler.
2. Você pediu atualização em vídeo, mas não quer assistir um textão rolando na tela.
3. A skill ketchup video transforma o resumo em um vídeo curto de slides.
4. Primeiro, define uma única frase central para você levar da história.
5. Depois monta até dez slides, evoluindo a mesma imagem para ninguém se perder.
6. Embaixo, coloca legendas grandes com o mesmo conteúdo do texto.
7. Mas no MiniMax Code o ffmpeg não vem pronto para gerar o arquivo final.
8. Se faltar o renderizador, ela avisa, entrega os slides em imagem e destaca as decisões pendentes.
9. Sem vídeo quebrado, você recebe clareza na hora.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–5s | Gancho | 1 | Celular 3D exibe parede cinza infinita de texto sobre `INCIDENTE LOGIN 2H` | `TEXTÃO NO CELULAR` | Rolagem rápida |
| 5–10s | Problema | 2 | Slides desconexos voam tortos tentando explicar tudo ao mesmo tempo | `VÍDEO CONFUSO` | Papel voando |
| 10–31s | Virada `/ketchup-video` | 3–8 | Placa `/ketchup-video` fixa 1 tela evolutiva em até `10 SLIDES` com legenda clara no rodapé; faz check de `ffmpeg` — quando dá `X`, troca elegantemente para cards de imagens + caixa `DECISÃO PENDENTE` | `1. ATÉ 10 SLIDES` · `2. LEGENDA CLARA` · `3. CHECA FFMPEG` | Clique projetor + bip de checagem |
| 31–38s | Payoff | 9 | Player limpo (ou deck de imagens) fecha com a frase-chave brilhando em destaque | `CLAREZA NA HORA` | Acorde suave |

## Look-Check obrigatório antes do render total
- [ ] Moldura do celular no Gancho e do projetor de slides na Virada com folga horizontal em `1080×1920`.
- [ ] Legenda simulada no rodapé do slide demonstrativo não colide com a barra de check `ffmpeg`.
- [ ] Contador `ATÉ 10 SLIDES` visível acima do quadro sem cortar no topo.
