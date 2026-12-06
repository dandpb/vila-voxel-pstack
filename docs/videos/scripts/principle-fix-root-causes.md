# principle-fix-root-causes — Trata a origem, não a febre

- **Skill:** `principle-fix-root-causes`
- **Bairro:** Praça dos Princípios
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~35–40 s (122 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-fix-root-causes · Corrige na origem`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-fix-root-causes rastreia o erro até o primeiro ponto de falha em vez de mascarar sintomas.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** quando o arquivo de configuração não existe, o import devolve uma lista vazia `[]` e o servidor sobe quebrado em silêncio; ou um erro `off-by-one` na paginação recebe só um `if` na listagem, enquanto outro laço igual continua quebrando.
- **Regra de ouro da skill (`skills.js`):** rastrear o sintoma até o primeiro erro legítimo do sistema, falhar alto na origem e corrigir o padrão em todos os pontos afetados (usada por `poteto-mode` e `no-comments`).

## Texto falado (`script.txt` — 1 frase por linha)
1. O servidor subiu sem erro nenhum, mas toda tela do sistema veio vazia!
2. O arquivo de configuração tinha sumido, e o import devolveu uma lista vazia para disfarçar o problema.
3. Colocar um curativo lá na tela final só esconde a doença enquanto o sistema continua doente.
4. O princípio fix root causes faz você rastrear o sintoma até o primeiro ponto em que tudo desandou.
5. Primeiro, reproduz a falha e pergunta se aquele estado silencioso faz algum sentido.
6. Não faz: o import precisa gritar na origem quando o arquivo falta.
7. E se o erro era de paginação, você busca todos os laços parecidos e corrige o padrão inteiro.
8. Acabou o mistério e acabou o bug repetido.
9. Consertou a raiz? O sintoma some sozinho.

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Painel verde `SERVIDOR ON` abre uma vitrine completamente vazia com som de grilo | `TUDO VAZIO?!` | Grilo cômico |
| 4–14s | Problema | 2–3 | Cano longo vem da caixa `CONFIG AUSENTE` soltando `[]` silencioso; na outra ponta, mão tenta tapar o furo com esparadrapo `IF LISTA VAZIA` enquanto água vaza por baixo | `DISFARÇOU O ERRO` | Água vazando + alerta |
| 14–29s | Virada `/principle-fix-root-causes` | 4–7 | Placa `/principle-fix-root-causes` segue o cano de volta até a origem `CONFIG AUSENTE`, troca a válvula muda por um alarme claro `ERRO: SEM CONFIG`; ao lado, radar acha 2 laços gêmeos de paginação e alinha ambos | `1. SEGUE ATÉ A ORIGEM` · `2. FALHA ALTO` · `3. CORRIGE PARES` | Radar + válvula fechando |
| 29–36s | Payoff | 8–9 | Origem travada segura, vitrine acende cheia de dados certos e sem nenhum esparadrapo | `RAIZ CONSERTADA` | Sino verde |

## Look-Check obrigatório antes do render total
- [ ] O trajeto do cano de `CONFIG AUSENTE` até a vitrine vazia cabe inteiro verticalmente em `1080×1920`.
- [ ] O esparadrapo `IF LISTA VAZIA` não sobrepõe o título `DISFARÇOU O ERRO`.
- [ ] Os 2 laços gêmeos iluminados pelo radar têm margens laterais livres e boa leitura no totem.
