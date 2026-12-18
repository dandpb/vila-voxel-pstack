# gemini-decision — Oráculo Decision · Zero textão, pura probabilidade!

- **Feature:** Oráculo Decision (`gemini-decision-2` & `gemini-decision-1`)
- **Onde aparece:** Barra superior (`⚖ Decision` → botão `▶ Animação`) e modal retrato (`#video-modal.portrait`)
- **Status:** `[✅] Publicado` (`43.80 s` · `5.67 MB` · `-15.0 LUFS` · `yuv420p` · `Freeze/Black QA: PASS`)
- **Artefatos gerados:** [gemini-decision.mp4](../../../public/videos/gemini-decision.mp4) · [gemini-decision-poster.jpg](../../../public/videos/gemini-decision-poster.jpg)
- **Título no catálogo (`videos.js`):** `Oráculo Decision · Zero textão, pura probabilidade!`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando o que muda com Gemini Decision 2 e 1 na Vila pstack: 0 tokens de saída, roteador das 60 skills, 24 princípios em paralelo, captura 3D multimodal e comparador D1 vs D2.`

## Premissa e conexão com a Vila
- **Problema real:** Pedir para um LLM generativo classificar ou rotear tarefas em JSON gera respostas longas, risco de quebra de parsing e custo/latência de tokens de saída.
- **Ganhos da nova implementação:** `gemini-decision-2` avalia perguntas `noul`, `choice` e `score` com **0 tokens de saída**, roteia em 1 chamada as 60 skills / 7 bairros / 22 playbooks, audita os 24 princípios em paralelo, aceita imagem da cena 3D (`captureSceneSnapshot`), usa confiança *spread-aware* para separar automação segura de revisão humana, e compara D1 vs D2 lado a lado.

## Texto falado (`script.txt` — 9 falas)
1. Você pede pra IA escolher uma skill, e ela manda uma redação gigante!
2. O JSON quebra, o relógio gira, e a conta de tokens explode!
3. Chega de textão! Agora a Vila tem o Oráculo Decision, com Gemini Decision dois.
4. Zero tokens de saída, e resposta em meio segundo!
5. Num único disparo, escolhe entre sessenta skills, sete bairros e vinte e dois playbooks.
6. Audita os vinte e quatro princípios em paralelo, e enxerga a foto da vila três D!
7. Mede a confiança real do risco pra saber se automatiza ou chama um humano.
8. Compara Decision um e dois lado a lado na tela.
9. Zero textão, zero chute: só decisão calibrada na hora!

## Plano de Cenas 9:16 executado (Storyboard em 4 atos)
| Tempo | Ato | Falas | Resumo visual validado |
| --- | --- | --- | --- |
| 0.0–10.2s | Gancho & Caos do Textão | 1–2 | Impressora jorra torre gigante de papel (`"Claro! Veja:"`), monitor trava em `RESPOSTA: 3 PÁGINAS!` → `JSON QUEBROU! · SAÍDA: 9.999 TOKENS`, foguete de tokens decola com sirene e carimbo `QUEBROU!` |
| 10.2–21.0s | Virada `Oráculo Decision 2` | 3–4 | Arena esmeralda e dourada apresenta `noul · choice · score`, painel `0 TOKENS DE SAÍDA · ~300 ms` e aro dourado `0` caindo com carimbo `0 TOKENS!` |
| 21.0–36.9s | Ganhos reais na Vila | 5–7 | Roteador em 1 disparo (`60 skills`, `7 bairros`, `22 playbooks`), grade com 24 princípios acendendo em paralelo + câmera 3D fotografando `cena-vila-3d.jpg`, e escudo de confiança (`≥ 0.65 AUTO` vs `< 0.65 HUMANO`) barrando o bug com `REVISÃO!` |
| 36.9–43.8s | Comparador D1 vs D2 & Payoff | 8–9 | Pódio animado `decision-2` (`290 ms`, `[0, 1]`, *spread-aware*) vs `decision-1` (`437 ms`, `[0.01, 0.99]`) e celebração dourada final `ZERO TEXTÃO. ZERO CHUTE. DECISÃO CALIBRADA!` |
