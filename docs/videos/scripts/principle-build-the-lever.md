# principle-build-the-lever — A alavanca antes do braço

- **Skill:** `principle-build-the-lever`
- **Bairro:** Bairro da Execução
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[~] Roteiro em revisão`
- **Duração alvo:** ~36–40 s (124 palavras PT-BR, `pt-BR-AntonioNeural` `+8%`)
- **Título no catálogo (`videos.js`):** `principle-build-the-lever · Crie o script, não edite na mão`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como /principle-build-the-lever substitui dezenas de edições manuais repetitivas por um codemod ou gerador reutilizável.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** trocar `formatMoney` por `formatBRL` em 40 chamadas espalhadas por 5 arquivos (ou padronizar cabeçalhos YAML de dezenas de `SKILL.md`) manualmente gera fadiga, erros de digitação e trabalho impossível de repetir na revisão.
- **Regra de ouro da skill (`skills.js`):** construir a ferramenta (codemod, script, gerador) que executa e repete o trabalho de forma verificável, em vez de fazer tudo na mão.

## Texto falado (`script.txt` — 1 frase por linha)
1. Quarenta chamadas para trocar na mão. O dev já estala os dedos e abre o primeiro arquivo!
2. Na décima troca o olho cansa, na vigésima escapa um bug e na trigésima o copy cola errado.
3. Trabalho repetitivo à mão é fábrica de erro bobo e perda de tempo.
4. O princípio build the lever manda construir a alavanca antes de puxar o peso.
5. Primeiro, você altera um único caso na mão e valida que compila.
6. Depois, escreve um script ou codemod que migra as outras trinta e nove chamadas.
7. Roda de novo sobre o primeiro arquivo para provar que nada muda duas vezes.
8. A ferramenta vai junto no diff para o revisor rodar também.
9. Não carregue pedra no braço: faça a máquina trabalhar por você!

## Plano de Cenas 9:16 (Storyboard em 4 atos)
| Tempo est. | Ato | Falas | Ação 3D e Enquadramento (1080×1920) | Texto na tela / Tela 3D | SFX |
| --- | --- | --- | --- | --- | --- |
| 0–4s | Gancho | 1 | Pilha gigante de 40 blocos `formatMoney` aparece; personagem estala os dedos com cara confiante | `40 TROCAS NA MÃO?` | Estalo de dedos + impacto |
| 4–13s | Problema | 2–3 | Time-lapse acelerado: personagem sua, olhos ficam em espiral no bloco 24 e digita `formatBLR` errado, soltando faísca vermelha | `FADIGA = BUG BOBO` | Teclado frenético + erro |
| 13–30s | Virada `/principle-build-the-lever` | 4–8 | Placa `/principle-build-the-lever` entrega uma chave inglesa azul: personagem troca 1 bloco, monta mini robô `CODEMOD` que varre os 39 blocos restantes em 1 segundo e testa `2x` no primeiro bloco (`0 mudanças`) | `1. VALIDA 1 CASO` · `2. CRIA CODEMOD` · `3. ENTREGA NO DIFF` | Chave catraca + zumbido robô + OK |
| 30–36s | Payoff | 9 | Personagem toma café tranquilo enquanto o robô `CODEMOD` empilha os 40 blocos `formatBRL` perfeitamente alinhados | `MÁQUINA FAZ O PESO` | Gole + sino de conclusão |

## Look-Check obrigatório antes do render total
- [ ] A pilha de 40 blocos cabe inteira no quadro vertical sem encostar no título superior.
- [ ] Mini robô `CODEMOD` e personagem escalonados em profundidade `Z` para evitar aperto lateral em `1080×1920`.
- [ ] Rótulos `formatMoney` e `formatBRL` com contraste alto e legível no totem da sala.
