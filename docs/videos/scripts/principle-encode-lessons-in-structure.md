# principle-encode-lessons-in-structure — Regra em código, não no README

- **Skill:** `principle-encode-lessons-in-structure`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–39 s (114 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-encode-lessons-in-structure · Lição vira lint`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-encode-lessons-in-structure transforma avisos ignorados do README em regras automáticas de lint e checks no CI.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** toda semana alguém esquece de validar o corpo da requisição ou de fechar a conexão do banco no fim do script; o time cola mais um aviso no `README` que ninguém lê e o bug volta na sprint seguinte.
- **Regra de ouro da skill (`skills.js`):** transformar lições recorrentes em estrutura executável (lint, flag, check de CI que falha sozinho) e remover o texto redundante.

## Texto falado (`script.txt` — 1 frase por linha)
1. Mais um aviso em letras garrafais no README: nunca esqueça de validar a requisição!
2. Na semana seguinte, outro dev ignora o texto e derruba a gravação de novo.
3. Documentar erro recorrente em parágrafo bonito é enxugar gelo com guardanapo.
4. O princípio encode lessons in structure tira a regra do texto e joga no código.
5. Primeiro, transforme a lição em regra de lint com mensagem clara do erro.
6. Depois, rode num arquivo errado e veja o check travar o merge sozinho.
7. Por fim, apague a instrução repetida do manual para não poluir a leitura.
8. Assim, até quem nunca abriu a documentação fica protegido na hora.
9. Não peça atenção de humano quando uma trava automática resolve!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Placa gigante `README: NÃO ESQUEÇA!` pisca em neon sobre uma parede | `AVISO NO README?` | Neon zumbindo |
| 4–13s | Problema | 2–3 | Dev voxel passa correndo olhando pro celular, nem vê a placa e pisa num buraco `SEM VALIDAÇÃO` | `NINGUÉM LÊ AVISO` | Passo + queda cômica |
| 13–30s | Virada `/principle-encode-lessons-in-structure` | 4–8 | Placa `/principle-encode-lessons-in-structure` derrete a placa de papel e forja uma cancela mecânica `LINT CHECK`: quando arquivo sem validação chega, cancela desce na hora (`ERRO: VALIDE O BODY`), e um aspirador limpa os parágrafos velhos do README | `1. VIRA LINT` · `2. TRAVA O MERGE` · `3. LIMPA O README` | Bigorna + trava metálica + bip |
| 30–36s | Payoff | 9 | Mesmo dev distraído tenta passar, a cancela barra na hora mostrando o conserto exato; ele corrige e passa no verde | `TRAVA AUTOMÁTICA` | Cancela subindo + acorde verde |

## Look-Check obrigatório antes do render total
- [ ] Texto da placa `README` e mensagem da cancela `LINT CHECK` não se sobrepõem na transição do Ato 2 para o 3.
- [ ] A cancela mecânica cabe de ponta a ponta na largura estreita `1080×1920` sem cortar os pilares laterais.
- [ ] Mensagem do lint na tela curta (`FALTA VALIDAR BODY`) e legível no totem da sala.
