# T5 — Avaliação do comportamento da demo

## Problem Statement

A demo precisa de uma verificação reproduzível que compare o roteador puro com casos sintéticos definidos previamente. As métricas são funcionais, não evidência de desempenho empresarial.

## Goals

- [x] Executar 14 casos curados pelo Node.js 24 sem servidor ou dependências novas.
- [x] Produzir relatório JSON determinístico, seguro para compartilhar e com métricas auditáveis.
- [x] Detectar divergências de rota, motivo, conteúdo e elegibilidade de versão.

## Out of Scope

| Item | Motivo |
| --- | --- |
| UI, dashboard, backend, telemetria de cliente | Não são necessários para avaliar o resolver puro. |
| Alterações no resolver, políticas de produção ou fluxo browser | O contrato T5 avalia comportamento existente com fixtures isoladas. |
| Métricas empresariais | A fixture é sintética e não representa tráfego ou resultados reais. |

## Assumptions & Open Questions

| Decisão | Padrão escolhido | Motivo | Confirmado? |
| --- | --- | --- | --- |
| Runtime e dependências | Node.js 24 e módulos nativos | Stack já instalada; execução headless. | Sim |
| Relatório e códigos de saída | JSON estável em stdout; 0 PASS, 1 divergência, 2 erro de configuração | Automação e diagnóstico sem expor dados ou erros brutos. | Sim |
| Oráculo de políticas | Snapshot literal e conjunto de referências elegíveis por cenário | Não derivar verdade esperada do catálogo em runtime nem do resolver. | Sim |
| Denominadores nulos | Razão `null` quando denominador é zero | Evita representar ausência de casos como sucesso. | Sim |

**Open questions:** none - all resolved or logged above.

## User Stories

### P1: Avaliar casos sintéticos ⭐ MVP

**User Story**: Como pessoa mantenedora, quero executar casos fixos contra o resolver para detectar regressões sem iniciar a aplicação.

**Why P1**: É a entrega central de T5.

**Acceptance Criteria**:

1. WHEN a CLI recebe um manifesto válido THEN o avaliador SHALL executar cada um dos 14 casos uma vez e emitir um único relatório JSON determinístico. (EVAL-01)
2. WHEN uma rota observada diverge da esperada THEN a CLI SHALL emitir status `FAIL` e terminar com código 1. (EVAL-02)
3. WHEN uma entrada de manifesto é inválida THEN a CLI SHALL terminar com código 2 sem relatório parcial de benchmark. (EVAL-03)
4. The avaliador SHALL calcular `routeAccuracy` como rotas iguais / casos executados. (EVAL-04)
5. The avaliador SHALL calcular `fallbackCorrectness` como fallbacks humanos válidos / casos esperados humanos. (EVAL-05)
6. The avaliador SHALL calcular `eligibleOrientationRate` usando a referência observada, metadados do snapshot literal e elegibilidade curada do cenário, incluindo toda orientação observada no denominador. (EVAL-06)
7. IF um denominador de métrica for zero THEN o avaliador SHALL emitir razão `null`. (EVAL-07)
8. IF o resolver lança exceção ou retorna forma inválida THEN o avaliador SHALL marcar o caso como falho sem expor exceção ou entrada bruta. (EVAL-08)
9. The relatório SHALL conter somente campos de evento permitidos e valores sintéticos conhecidos, sem texto livre ou dados pessoais. (EVAL-09)
10. WHEN o manifesto tem divergência apenas no resultado esperado THEN o avaliador SHALL aceitar a fixture e reportar a divergência como falha. (EVAL-10)
11. WHEN a rota esperada e a observada são orientação THEN o avaliador SHALL comparar fonte e corpo literais com o snapshot de `expectedPolicyRef`, mantendo a referência observada como base da elegibilidade. (EVAL-11)

**Independent Test**: Executar `npm run --silent evaluate` duas vezes e comparar bytes e resultados; alterar a rota esperada de uma fixture e confirmar saída 1.

## Edge Cases

- IF não há casos humanos ou orientações observadas THEN as métricas correspondentes SHALL manter denominador zero e razão `null`.
- IF um caso esperado humano retorna orientação THEN a orientação SHALL entrar no denominador de elegibilidade sem contar como fallback correto.
- IF a rota humana tem motivo incorreto THEN a precisão de rota SHALL permanecer correta e o fallback SHALL falhar.
- IF a rota de orientação tem versão incorreta ou payload incorreto THEN o avaliador SHALL preservar a distinção entre rota, elegibilidade e correspondência de payload.
- IF uma orientação é malformada ou tem tema externo incoerente THEN o avaliador SHALL incluí-la no denominador de elegibilidade, não no numerador, e emitir campos inaplicáveis como `null`.
- IF a rota observada é orientação quando a esperada é humana THEN o relatório SHALL manter `payloadMatch` como `null`.

`versionEligible` avalia a referência observada contra o cenário e o snapshot literal. `payloadMatch` avalia fonte e corpo contra o snapshot da referência esperada; a comparação privada da identidade esperada também é requisito para `casePass`. Para rota esperada humana, `payloadMatch` é inaplicável (`null`).

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
| --- | --- | --- | --- |
| EVAL-01 | P1 | Implemented | Verified (independent) |
| EVAL-02 | P1 | Implemented | Verified (independent) |
| EVAL-03 | P1 | Implemented | Verified (independent) |
| EVAL-04 | P1 | Implemented | Verified (independent) |
| EVAL-05 | P1 | Implemented | Verified (independent) |
| EVAL-06 | P1 | Implemented | Verified (independent) |
| EVAL-07 | P1 | Implemented | Verified (independent) |
| EVAL-08 | P1 | Implemented | Verified (independent) |
| EVAL-09 | P1 | Implemented | Verified (independent) |
| EVAL-10 | P1 | Implemented | Verified (independent) |
| EVAL-11 | P1 | Implemented | Verified (independent) |

**Coverage:** 11 requisitos; todos mapeados à implementação e testes. Gates do autor e validação independente PASS; ver `.specs/features/t5-avaliacao/validation.md`.

## Success Criteria

- [x] Fixture baseline: 14/14 rotas, 10/10 fallbacks e 4/4 elegibilidades.
- [x] Testes nativos cobrem divergência, dados inválidos, métricas, determinismo e privacidade.
- [x] CLI funciona sem servidor, dependências novas ou alterações aos dados persistidos.

Implementação e gates do autor passaram; validação independente PASS em 11/11 critérios.
