# reflect — O que aprendemos hoje não pode evaporar

- **Skill:** `reflect`
- **Bairro:** Torre do Modo
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (119 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `reflect · Sessão vira melhoria`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /reflect minera lições duráveis da conversa e propõe edições com aprovação prévia, detalhando o limite de destino do Cursor.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** durante uma sessão longa, o dev corrigiu o agente três vezes por rodar teste unitário em vez do app real, ou tropeça toda semana no mesmo erro de formatação em `docs/*.md`, e tudo se perde quando o chat acaba.
- **Regra de ouro da skill (`skills.js`):** varrer a transcrição atrás de correções, comandos descobertos e checagens puladas; filtrar o que ainda vale em seis meses (descartando SHA e versão); mandar checagens mecânicas para backlog de lint/script; apresentar `Aceito`, `Rejeitado` e `Backlog` esperando aprovação explícita (nunca editar `plugins/cache/` nem abrir PR sozinho).
- **Limitação a respeitar (`parcial`):** as edições de destino miram `.cursor/skills/` e `~/.cursor/skills/`, pastas que o MiniMax Code não usa como destino automático.

## Texto falado (`script.txt` — 1 frase por linha)
1. Você corrigiu o agente três vezes na mesma sessão porque ele rodou o teste errado.
2. Quando o chat fecha, a lição evapora e amanhã você repete a mesma bronca.
3. A skill reflect minera a conversa em busca de aprendizados duráveis para suas skills.
4. Primeiro, ela separa correções suas, comandos descobertos e checagens puladas no caminho.
5. Descarta detalhes que envelhecem rápido, como versão ou hash, e manda erros repetitivos para virarem lint.
6. O que sobra vira lista de Aceito, Rejeitado e Backlog com o destino exato, esperando sua aprovação.
7. Vale lembrar que a edição automática na pasta de skills do Cursor não ocorre no MiniMax Code.
8. Nada muda sem seu aval, e a sessão de hoje melhora a de amanhã.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Agente roda placa `UNIT TEST` pela terceira vez enquanto dev aponta frustrado para `APP REAL` | `3X O MESMO ERRO` | Buzzer triplo |
| 4–12s | Problema | 2 | Janela do chat se apaga em fumaça cinza; no dia seguinte surge o mesmo aviso vermelho de erro | `LIÇÃO EVAPOROU` | Vento/sumiço + alerta |
| 12–31s | Virada `/reflect` | 3–7 | Lupa roxa `/reflect` varre a fita do chat: joga `SHA / v1.2` fora, envia erro de `.md` para caixa `LINT BACKLOG` e abre prancheta com 3 gavetas (`ACEITO`, `REJEITADO`, `BACKLOG`) travadas com cadeado esperando clique; selo lateral indica `.cursor/skills` | `1. MINERA CORREÇÕES` · `2. FILTRA DURÁVEL` · `3. PEDE AVAL` | Escaneamento + clique de gaveta |
| 31–39s | Payoff | 8 | Dev dá joinha verde no cadeado; gaveta `ACEITO` acende suave enquanto a fila do próximo dia aparece limpa | `HOJE ENSINA AMANHÃ` | Chime positivo |

## Look-Check obrigatório antes do render total
- [ ] Prancheta com as 3 seções (`ACEITO`, `REJEITADO`, `BACKLOG`) organizada em pilha vertical para caber com folga em `1080×1920`.
- [ ] Fumaça do chat apagando no Ato 2 não pode encobrir a legenda `LIÇÃO EVAPOROU`.
- [ ] Cadeado de aprovação humana visível e destacado mesmo na versão reduzida do totem 3D.
