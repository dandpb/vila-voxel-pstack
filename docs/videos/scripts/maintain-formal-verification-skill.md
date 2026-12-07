# maintain-formal-verification-skill — Modelo antigo vs. código novo

- **Skill:** `maintain-formal-verification-skill`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `parcial`
- **Status:** `[✅] Publicado (9.5/10 · 1 rodada)` (`44.51 s` · `4.28 MB` · `-14.0 LUFS` · `0 freeze/black`)
- **Artefatos gerados:** [maintain-formal-verification-skill.mp4](../../../public/videos/maintain-formal-verification-skill.mp4) · [maintain-formal-verification-skill-poster.jpg](../../../public/videos/maintain-formal-verification-skill-poster.jpg)
- **Duração medida:** `44.51 s` (119 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`, ajuste fino `1.015x`)
- **Título no catálogo (`videos.js`):** `maintain-formal-verification-skill · Realinhar prova formal`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /maintain-formal-verification-skill atualiza modelos formais após refatorações e distingue drift do modelo de bug real no código.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** a função de lease foi dividida e renomeada depois do último commit provado, e quando o modelo volta a rodar e falha ninguém sabe se o código quebrou a regra ou se o modelo ficou desatualizado.
- **Regra de ouro da skill (`skills.js`):** ler todos os commits desde o último checkpoint, atualizar o modelo a partir do código novo sem moldá-lo para passar, testar que a checagem ainda falha com uma quebra intencional e simular o contraexemplo passo a passo contra o código real.
- **Limitação a respeitar (`parcial`):** depende de verificadores externos (TLC com Java, mise ou toolchain Lean 4) fora do ambiente padrão do MiniMax Code.

## Texto falado (`script.txt` — 1 frase por linha)
1. O modelo formal que passou mês passado pode estar provando um código que já mudou.
2. Após uma refatoração, a função virou duas e o modelo nem ficou sabendo.
3. A skill maintain formal verification skill realinha a prova com o código de hoje.
4. Primeiro, lê os commits recentes e atualiza o modelo pela realidade, nunca para forçar verde.
5. Depois, quebra o código de propósito para confirmar que a checagem ainda apita erro.
6. Se falhar de verdade, simula o contraexemplo passo a passo contra o código real.
7. Assim você descobre se era modelo atrasado ou bug novo no commit.
8. Como exige ferramentas externas como TLC ou Lean quatro, rode com a toolchain instalada.
9. Prova atualizada evita falsa segurança depois da refatoração.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4,3s | Gancho | 1 | Monitor na praça exibe `MODELO VELHO!` (`SELO DE MÊS PASSADO...` · `Código mudou após refactor` · `FIO DO MODELO FICOU SOLTO!`) | `MODELO VELHO!` · `FIO DO MODELO FICOU SOLTO!` | Pluck atento |
| 4,3–9,3s | Problema | 2 | No escritório, `PROVADO ANTIGO` (`lease() virou 2 funções`) e `FALHOU AO RODAR` viram alarme vermelho no frame 196 (`ENGANA O TIME! ✖` / `PARADO NO ESCURO! ✖`) | `CÓDIGO MUDOU · MODELO PAROU` → `FALSA SEGURANÇA! ✖` | Whoosh + batida grave + buzzer |
| 9,3–40,1s | Virada `/maintain-formal-verification-skill` | 3–8 | No Laboratório (`/maintain-formal-verification-skill`), exibe `MAINTAIN FORMAL`, `1. LÊ COMMITS E REALINHA`, `2. QUEBRA DE PROPÓSITO`, `3. DRIFT OU BUG NOVO?` e em `34,5s` o card âmbar `PARCIAL: TOOLCHAIN` (`TLC (Java) ou Lean 4`) | `1. LÊ COMMITS E REALINHA` · `2. QUEBRA DE PROPÓSITO` · `3. DRIFT OU BUG NOVO?` · `PARCIAL: TOOLCHAIN` | Whoosh + stamps + key clicks |
| 40,1–44,5s | Payoff | 9 | No frame 1202 vira esmeralda `MODELO SINCRONIZADO ✓` com luz dourada e selo `PRONTO ✓` | `MODELO SINCRONIZADO ✓` · `PROVA ATUALIZADA ✓` · `PRONTO ✓` | Stamp + chimes |

## Look-Check obrigatório antes do render total
- [x] Telas `PROVADO ANTIGO` e `FALHOU AO RODAR` alinhadas com zero sobreposição no frame 199.
- [x] Bifurcação `3. DRIFT OU BUG NOVO?` e card `PARCIAL: TOOLCHAIN` legíveis com margem segura em `1080×1920`.
- [x] Painel final `MODELO SINCRONIZADO ✓` e totem `PRONTO ✓` nítidos sem disputa com os personagens.
