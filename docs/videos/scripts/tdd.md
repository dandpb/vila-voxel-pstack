# tdd — O centavo que sumiu

- **Skill:** `tdd`
- **Bairro:** Laboratório de Verificação
- **Suporte no MiniMax Code:** `sim`
- **Status:** `[✅] Publicado` (`9.3 / 10` na revisão crítica; `39.47 s` · `5.63 MB`)
- **Artefatos gerados:** [tdd.mp4](../../../public/videos/tdd.mp4) · [tdd-poster.jpg](../../../public/videos/tdd-poster.jpg)
- **Título no catálogo (`videos.js`):** `TDD na prática · O centavo que sumiu`
- **Nota no catálogo (`videos.js`):** `Curta animado (9:16) mostrando como usar /tdd: escrever um teste barato que falha pelo motivo exato, corrigir o cálculo e travar a regressão em verde.`

## Premissa e conexão com a Vila
- **Problema real (`exemplos.js`):** `parsePrice` e o cálculo de total do carrinho perdem 1 centavo por arredondamento/divisão inteira sem um teste barato protegendo a conta.
- **Regra de ouro da skill (`skills.js`):** escrever um teste barato que falhe pelo motivo exato **antes** de corrigir o código, depois corrigir e travar a regressão em verde.

## Texto falado (`script.txt` — 9 falas)
1. Um centavo sumiu do carrinho de compras. E ninguém viu!
2. O dev abriu o código, mudou uma linha sem teste, e comemorou rápido demais.
3. Dois dias depois, um colega mexeu no preço, e o mesmo erro voltou para produção!
4. Com a skill TDD, você inverte o jogo.
5. Primeiro, escreve um teste barato para o cálculo do carrinho, e roda antes de corrigir.
6. Ele falha em vermelho, pelo motivo exato.
7. Agora sim você corrige a conta, roda de novo, e o painel acende em verde!
8. Na próxima mudança, o teste trava o bug na hora.
9. Teste barato, bug preso para sempre!

## Plano de Cenas 9:16 executado (referência do piloto)
| Tempo | Ato | Falas | Resumo visual validado |
| --- | --- | --- | --- |
| 0.0–3.5s | Gancho | 1 | Recibo erguido mostrando `Total: R$ 9,99` vs `R$ 10,00`, moeda dourada quicando abaixo do texto `"CADÊ O CENTAVO?!"` sem sobreposição |
| 3.5–13.3s | Problema sem teste | 2–3 | Dev ajusta uma linha sem teste e comemora; colega altera o preço depois e produção acende alerta vermelho de regressão |
| 13.3–29.5s | Virada `/tdd` | 4–7 | Painel `/tdd` abre o teste de `parsePrice`, roda em vermelho exato (`Esperado: 300 / Recebido: 299`), corrige a conta e vira para painel verde |
| 29.5–39.5s | Payoff | 8–9 | Escudo verde de regressão barra nova mudança quebrada antes do merge; fechamento com slogan final |

## Notas de validação incorporadas no Playbook
- Na 1ª versão, a moeda sobrepunha `"CADÊ O CENTAVO?!"` e monitores tocavam as bordas laterais em `9:16`. Subir o recibo, reduzir/abaixar a moeda e recuar as câmeras resolveu no re-render.
- Re-encode de `CRF 19 (1080×1920, 20 MB)` para `CRF 24 slow (720×1280, 5.63 MB)` reduziu em 72% o peso de rede mantendo nitidez no modal e no totem 3D.
