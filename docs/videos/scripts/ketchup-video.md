# ketchup-video — Quando o resumo precisa virar vídeo curto

- **Skill:** `ketchup-video`
- **Bairro:** Casa de Explicação e Contexto
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.6/10 · 2 rodadas)` (`43.83 s` · `4.12 MB` · `-14.5 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [ketchup-video.mp4](../../../public/videos/ketchup-video.mp4) · [ketchup-video-poster.jpg](../../../public/videos/ketchup-video-poster.jpg)
- **Duração medida:** `43.83 s` (114 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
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
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,4s | Gancho | 1 | Monitor na praça exibe `TEXTÃO NO CELULAR!` (`INCIDENTE DUROU 2 HORAS` · `Resumo enorme para ler` · `COMO EXPLICAR SEM PAREDÃO?`) | `TEXTÃO NO CELULAR!` · `INCIDENTE DUROU 2 HORAS` | Pluck atento |
| 4,4–9,5s | Problema | 2 | No escritório, `PAREDÃO DE TEXTO` e `SLIDES SOLTOS` viram alarme vermelho no frame 200 (`RESUMO IGNORADO! ✖` / `ERRO AO EXPORTAR! ✖`) | `RESUMO LONGO DEMAIS` → `NINGUÉM LÊ TUDO! ✖` | Whoosh + batida grave + buzzer |
| 9,5–39,8s | Virada `/ketchup-video` | 3–8 | Na Casa de Explicação (`/ketchup-video`), exibe `KETCHUP-VIDEO`, `1. UMA FRASE CENTRAL`, `2. ATÉ 10 SLIDES EM CADEIA`, `3. LEGENDAS GRANDES` e em `28,1s` o card âmbar `PARCIAL: CHECA FFMPEG` (`Faltou? Entrega imagens + decisões ✓`) | `1. UMA FRASE CENTRAL` · `2. ATÉ 10 SLIDES EM CADEIA` · `3. LEGENDAS GRANDES` · `PARCIAL: CHECA FFMPEG` | Whoosh + stamps + key clicks |
| 39,8–43,8s | Payoff | 9 | No frame 1194 vira esmeralda `CLAREZA NA HORA ✓` com luz dourada e selo `PRONTO ✓` | `CLAREZA NA HORA ✓` · `HISTÓRIA CLARA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Moldura do monitor no Gancho e telas de slides na Virada com folga horizontal em `1080×1920`.
- [x] Cards `2. ATÉ 10 SLIDES EM CADEIA`, `3. LEGENDAS GRANDES` e `PARCIAL: CHECA FFMPEG` sem colisões.
- [x] Painel final `CLAREZA NA HORA ✓` e totem `PRONTO ✓` legíveis na miniatura.
