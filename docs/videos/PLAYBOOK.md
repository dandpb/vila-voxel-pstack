# Playbook de Produção — Vídeos Curtos 9:16 das 60 Skills (Vila pstack)

Este documento registra o processo completo para criar, renderizar, revisar e integrar os vídeos curtos animados (`9:16`) de cada skill na **Vila pstack**, consolidando todas as lições e correções aplicadas até o piloto `tdd` atingir **9.3 / 10** na revisão crítica independente.

Use este guia junto com o [TRACKER.md](./TRACKER.md) sempre que uma nova sessão ou outro agente assumir o trabalho.

---

## 1. Handoff rápido — Como continuar de onde paramos

Antes de escrever um roteiro ou renderizar um vídeo novo, leia estes arquivos nesta ordem:

1. [TRACKER.md](./TRACKER.md) — mostra exatamente quais skills estão publicadas, em revisão de roteiro, renderizadas ou pendentes, além do diário da última sessão.
2. [src/data/skills.js](../../src/data/skills.js) — catálogo oficial das 60 skills (`id`, `pt`, `cluster`, `funciona`, `motivo`, `cursor_only`, `chama`, `chamado_por`, `gatilho`).
3. [src/data/exemplos.js](../../src/data/exemplos.js) e [src/data/exemplos/*.json](../../src/data/exemplos/a.json) — casos concretos de uso usados como matéria-prima para as histórias e painéis da sala 3D.
4. [src/data/videos.js](../../src/data/videos.js) — registro dos MP4s publicados na Vila (`VIDEOS`).

### Regras operacionais do repositório

- **Controle de versão:** mantenha alterações locais sem `git add` / `git commit`, salvo pedido explícito do usuário.
- **Limpeza de `public/`:** frames `.jpg`, áudios `.wav`/`.mp3`, arquivos intermediários `work/` e `qa_sheet.jpg` ficam no diretório de estúdio/scratch, **nunca** dentro de `public/` ou `dist/`. Apenas `<id>.mp4` e `<id>-poster.jpg` vão para `public/videos/`.
- **Fidelidade ao suporte no MiniMax Code:** se `SKILLS[id].funciona` for `'parcial'` ou `'nao'`, o vídeo ensina o fluxo principal mas não promete o que só existe no Cursor (cite honestamente o limite quando relevante, especialmente em `make-bot-ui`).
- **Portão obrigatório após mudanças no app:** sempre execute `npm run check` e `npm run build` na raiz do projeto.

---

## 2. Padrão técnico validado (Piloto `tdd`)

| Parâmetro | Padrão adotado | Referência do piloto `tdd` |
| --- | --- | --- |
| **Proporção / Resolução final** | `9:16` · `720×1280` (render interno em `1080×1920`, downsample Lanczos) | `720×1280` |
| **Taxa de quadros & Duração** | `30 fps` · `30–45 s` (ideal `32–42 s`, ~100–130 palavras PT-BR) | `39.47 s` (1.184 frames) |
| **Codec / Bitrate / Tamanho** | H.264 (`-preset slow -crf 24 -pix_fmt yuv420p`) + AAC `128k` + `+faststart` · **≤ 6 MB** | `5.63 MB` (`5.900.613` bytes) |
| **Poster** | `<id>-poster.jpg`, `540×960` (`scale=540:960:flags=lanczos -q:v 4`) · ~40–60 KB | `51.382` bytes |
| **Narração TTS (PT-BR)** | `edge-tts`, voz `pt-BR-AntonioNeural`, velocidade `+8%`, `boundary="WordBoundary"` | `voice.mp3` + `words.json` |
| **Loudness final** | `-14 LUFS`, `TP = -1.5 dBTP`, `LRA = 7`, `48 kHz` estéreo | `-14.9 LUFS` |
| **Mixagem (RMS com gate `-40 dB`)** | Música em `50%` da voz (`-6.0 dB`); SFX `<= -6.0 dB` com pico `<= 0.7x` do pico da voz; headroom único `0.95` | Música `-6.02 dB`, SFX `-6.94 dB`, pico `0.49x` |
| **QA de vídeo** | `freezedetect=n=0.0005:d=0.4`, `blackdetect=d=0.05`, folha de contato `5×4` | `0` congelamentos, `0` quadros pretos |

---

## 3. Ambiente e Estúdio de Referência

- **Skill global do motor 3D de animação:** `C:\Users\Daniel\.agents\skills\cartoon-audio-short\` (contém `kit/`, `vendor/three.module.js`, `vendor/toon.ts`).
- **Estúdio piloto funcional:** `C:\Users\Daniel\.gemini\antigravity\brain\5f8e2027-8335-4967-b211-e88b459441f3\scratch\tdd-short\`
  - Scripts Python: `gen_tts.py`, `audio.py`, `mix.py`, `finish.py`, `sheet.py`
  - Renderizador headless: `render.mjs` (Chromium via `playwright-core`)
  - Cena WebGL (`web/`): `index.html`, `toonbase.js`, `devcast.js`, `toon.js`, `paint.js`, `motion.js`, `main.js`, `story.js`
- **Dependências locais já validadas (Windows + Python 3.14):**
  - Python: `edge-tts`, `numpy`, `Pillow`, `scipy`, `imageio-ffmpeg` (fornece `ffmpeg` sem precisar de instalação global).
  - Node: `playwright-core` apontando para Chromium local com ANGLE D3D11 (`--use-gl=angle --use-angle=d3d11 --ignore-gpu-blocklist --enable-webgl`).
  - Performance medida na **AMD Radeon RX 9070 XT**: `~0.083 s/frame` (~98 s para um vídeo de ~40 s).
  - Flags úteis de `render.mjs`: `SWIFTSHADER=1` (fallback CPU caso não haja GPU), `RESUME=1` (retoma render interrompido sem refazer frames já gravados), `WEB=<pasta>` (aponta para outro diretório web sem duplicar `node_modules`).

> **Nota de escala (lote das 60 skills):** antes de renderizar a Onda 1 em lote, vale parametrizar o estúdio (ou criar uma pasta irmã compartilhando `web/toonbase.js`, `web/toon.js`, `web/devcast.js` e `node_modules`) para que cada skill tenha apenas seu `script.txt`, `story.js` e `audio_spec` dedicados.

---

## 4. Passo a Passo de Produção (Etapas 0 a 7)

### Etapa 0 — Selecionar a skill e coletar evidência
1. Escolha a próxima skill prioritária no [TRACKER.md](./TRACKER.md).
2. Leia o registro em `SKILLS[id]` (`src/data/skills.js`) e os exemplos em `exemplosDe(id)` (`src/data/exemplos.js`).
3. Confira com quem ela conversa (`chama`, `chamado_por`) para reforçar o gancho prático com o fluxo da Vila.

### Etapa 1 — Escrever história e roteiro (`docs/videos/scripts/<id>.md`)
Estruture a narrativa em **4 atos curtos**, entre **8 e 10 falas** (~100–130 palavras, totalizando ~32–42 s em `+8%`):
1. **Gancho (3–5 s):** uma situação concreta e visualmente engraçada/urgente (ex.: "Um centavo sumiu do carrinho", "Deploy das 14h derrubou o login").
2. **Problema sem a skill (8–10 s):** mostra o atalho errado ou dor real do dev (chutar correção, empilhar `if/else`, dar merge no escuro, mandar texto com cara de robô).
3. **Virada com `/<id>` (14–18 s):** ativa a skill e executa **3 passos concretos** ligados aos exemplos reais da sala (fáceis de enxergar em props 3D + texto curto na tela).
4. **Payoff (4–6 s):** resultado travado e frase de fechamento memorável (1 frase curta).

> **Estratégia recomendada pelo usuário:** redigir e aprovar os roteiros em ondas antes de disparar os renders em lote na GPU.

### Etapa 2 — Gerar voz e timestamps (`gen_tts.py`)
1. Copie as linhas faladas puras (uma frase por linha, sem marcas de cena) para `script.txt`.
2. Rode `python gen_tts.py`.
3. Confira `work/phrases.json`: cada bloco de cena deve casar com os índices `[f0..f1]` das frases reais, evitando cortes secos no meio de palavras. Se passar de `45 s`, enxugue o roteiro agora antes de animar.

### Etapa 3 — Montar cenas 3D + Look-Check Stills (`render.mjs` + `sheet.py`)
1. Implemente `story.js` usando os personagens/cenários de `toon.js` / `devcast.js` e marcando cada cena com `phrases.json`.
2. Renderize **apenas 1 frame por batida/cena** (ex.: 10–15 stills distribuídos pelo vídeo) com `node render.mjs stills <lista_frames>` e monte a folha de contato (`sheet.py`).
3. **Inspecione visualmente os stills ANTES do render completo.** Só avance se passar em todos os critérios de enquadramento 9:16 da Seção 5.

### Etapa 4 — Renderizar todos os frames (`render.mjs`)
1. Rode `node render.mjs frames 0-<frames30>`.
2. Em caso de interrupção, retome com `RESUME=1 node render.mjs frames 0-<frames30>`.

### Etapa 5 — Trilha, SFX e Mixagem (`audio.py` + `mix.py`)
1. Sincronize eventos de SFX (digitação, erro vermelho, sucesso verde, notificação, impacto) nos segundos/frames exatos de `phrases.json`.
2. Rode `python audio.py` e `python mix.py voice.mp3 music.wav sfx.wav`.
3. Valide o log de saída: música próxima de `-6.0 dB`, SFX `<= -6.0 dB` e `sfx_peak/voice_peak <= 0.70x`.

### Etapa 6 — Masterização, Poster e QA (`finish.py`)
1. Rode `python finish.py "e:\Development\vila-voxel-pstack\public\videos\<id>.mp4"`.
2. Verifique:
   - Tamanho do MP4 **≤ 6 MB** (`720×1280`, `faststart`).
   - Poster gerado em `public/videos/<id>-poster.jpg` (`540×960`).
   - `Freeze/Black QA: PASS (none)`.
   - `Loudness QA` próximo de `-14.0 LUFS` (`±1.0 LU`).
   - Abra `out/qa_sheet.jpg` e faça inspeção visual final da folha `5×4` (20 quadros do vídeo completo).

### Etapa 7 — Integrar na Vila e validar no navegador
1. Registre a skill em [`src/data/videos.js`](../../src/data/videos.js):
   ```js
   "<skill-id>": {
     src: './videos/<skill-id>.mp4',
     poster: './videos/<skill-id>-poster.jpg',
     title: '<Título curto da história>',
     note: '<Resumo de 1 frase em PT-BR explicando o que o curta demonstra.>',
     aspect: '9/16',
   }
   ```
   *(Nenhuma alteração adicional em `room.js`, `presentation.js`, `main.js` ou `index.html` é necessária: a presença em `videoDe(id)` já ativa automaticamente o totem 9:16 na parede do fundo da sala, o botão `#room-video`, e o botão no cartão da skill.)*
2. Rode os portões do repositório:
   - `npm run check` (deve retornar `failures: []`, `warnings: []`)
   - `npm run build` (deve compilar sem erros)
3. Valide no navegador entrando na sala da skill (Desktop e WebGL):
   - Totem 9:16 legível na parede do fundo, com selo inferior sem encostar no banner nem nas placas dos pedestais.
   - Painéis de `QUANDO USAR` sem corte/overflow horizontal.
   - Modal `#video-modal.portrait` abre pelo totem 3D, pelo `#room-video` e pelo botão do cartão, toca áudio/vídeo e fecha no `Esc` ou fundo sem erros de console.
4. Atualize o status da skill para `[✅] Publicado` no [TRACKER.md](./TRACKER.md).

---

## 5. Lições aprendidas e correções já consolidadas (`5.6 → 9.3 / 10`)

Estas regras vieram diretamente das **4 rodadas de revisão crítica independente** do piloto `tdd` e **devem ser seguidas em todo vídeo novo**:

### Regras de composição para o curta 9:16 (vídeo)
- **Zonas seguras laterais e verticais:** em `1080×1920`, telas de código, monitores, gráficos e headers precisam de margem horizontal folgada; prefira componentes mais estreitos e câmera levemente recuada para não cortar títulos nas bordas.
- **Zero colisão prop vs. texto:** objetos em destaque (como moedas, placas, notificações ou pop-ups) **nunca** podem passar por cima de texto de gancho ou legenda central; teste o frame exato do clímax nos stills.
- **Personagens em profundidade (`Z`):** em cena estreita 9:16, distribua 2 personagens escalonados em profundidade (um mais atrás/lateral, outro à frente) em vez de lado a lado encostando nas bordas.
- **Tipografia legível em `720×1280` e no totem 3D:** títulos de impacto em caixas de texto curtas (máx. 2–4 palavras por linha) e alto contraste, pois o mesmo MP4 também roda em miniatura dentro do totem da sala 3D.

### Regras de UI/3D já resolvidas na Vila (não regredir!)
- **Sala 3D (`src/room.js`):** quando `videoDe(id)` existe, os 3 painéis do fundo encolhem para `panelW = 3.45` (`x = [-5.05, -1.4, 2.25]`), abrindo espaço para o totem 9:16 em `(5.35, 3.68, -4.84)` com selo na base (`y = -1.58`), `crossOrigin = 'anonymous'` antes de `src`, `softwareColor` escuro no fallback 2D, `<video>` ignorado em `software === true`, `'Clique para assistir'` quando `software || reducedMotion`, e limpeza completa em `dispose()`.
- **Pílulas de `QUANDO USAR` (`src/room.js`):** contagem automática de largura com redução dinâmica de fonte e quebra em 2 linhas para gatilhos longos (fundamental para skills como `principle-separate-before-serializing-shared-state` ou `typescript-best-practices`).
- **Acessibilidade, teclado e viewports curtos (`index.html`, `src/main.js`, `src/presentation.js`, `src/presentation.css`):**
  - Modal `#video-modal` com `role="dialog"`, `aria-modal="true"`, `aria-labelledby="video-title"`, clique no fundo para fechar, retry automático se `video.error`, sentinelas de foco sem bloquear os controles internos de `<video controls>`.
  - `Escape` em camadas (`#video-modal` → `#map-panel`/`#help-panel` → `#graph` → `#skills-panel` → `#card-panel` → `leaveRoom()`), funcionando inclusive quando o foco está em `#skills-search`.
  - Exclusão mútua entre todos os painéis laterais/modais e barra `#room-bar` responsiva em `1280×320` sem cobrir as placas dos 3 pedestais.
- **Melhorias cosméticas opcionais herdadas da Rodada 4 (`MINOR`, não bloqueantes):**
  - Em [`index.html`](../../index.html#L50-L58), trocar `aria-hidden="true"` das sentinelas focáveis por ausência do atributo ou usar `inert` nos irmãos quando o modal abrir (evita alerta `aria-hidden-focus` em auditoria automatizada).
  - Em [`src/presentation.js`](../../src/presentation.js#L556), trocar o callback inline de `#skills-close` por `closeList`.

---

## 6. Template padrão de roteiro (`docs/videos/scripts/<id>.md`)

Copie este molde ao criar o arquivo de roteiro de uma nova skill:

```markdown
# <id> — <Título curto e chamativo>

- **Skill:** `<id>`
- **Bairro:** <nome do cluster>
- **Suporte no MiniMax Code:** `sim` | `parcial` | `nao`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–40 s (~110 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `<Título curto>`
- **Nota no catálogo (`videos.js`):** `<Resumo em 1 frase sobre o que o vídeo ensina.>`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** <qual exemplo real inspira a história>
- **Regra de ouro da skill (`skills.js`):** <resumo fiel do que ela faz>
- **Limitação a respeitar (se parcial/nao):** <o que NÃO prometer no vídeo>

## Texto falado (`script.txt` — 1 frase por linha)
1. ...
2. ...
...
9. ...

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | ... | ... | ... |
| 4–13s | Problema | 2–3 | ... | ... | ... |
| 13–31s | Virada `/<id>` | 4–7 | ... | ... | ... |
| 31–38s | Payoff | 8–9 | ... | ... | ... |

## Look-Check obrigatório antes do render total
- [ ] Nenhum texto de gancho/card sobreposto por prop ou cabeça de personagem.
- [ ] Margens horizontais livres nos monitores/cartões em `1080×1920`.
- [ ] Frases curtas nas telas 3D (legível tanto em `720×1280` quanto no totem da sala).
```
