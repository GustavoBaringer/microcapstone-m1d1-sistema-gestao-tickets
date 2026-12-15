# Conclusão acadêmica do capstone

## Problem Statement

A demonstração T2–T5 está implementada, mas uma pessoa externa ainda precisa de passos reproduzíveis para executar o núcleo e, opcionalmente, a interface. O fechamento acadêmico também deve separar uma proposta futura de piloto de uma execução empresarial e registrar a decisão sobre LLM sem transformar hipótese em resultado.

## Goals

- [x] Documentar e reproduzir a execução headless T5 numa cópia limpa, sem `node_modules`.
- [x] Entregar plano acadêmico de piloto marcado NO-GO para execução empresarial.
- [x] Registrar a decisão de não adotar LLM agora e os critérios para reavaliar.

## Out of Scope

| Item | Motivo |
| --- | --- |
| Piloto empresarial executado ou uso de dados reais | Não há empresa, baseline, plataforma, orçamento ou autorização confirmados. |
| Implementação ou benchmark de LLM | T8 decide se há justificativa para avançar; não obriga construir um modelo ou integração. |
| Mudanças de produto, UI ou backend | T6 trata de reprodução/documentação. |

## Assumptions & Open Questions

| Decisão | Padrão escolhido | Motivo | Confirmado? |
| --- | --- | --- | --- |
| Runtime de reprodução | Node.js 24, preflight em 24.21.0; `npm ci` para UI | Alinha runtime e lockfile conhecidos, mantendo o núcleo sem instalação. | Sim |
| Alcance de T7 | Plano acadêmico entregue; execução de piloto real bloqueada | Dados e aprovações empresariais não foram fornecidos. | Sim |
| Decisão T8 | Não adotar nem implementar LLM agora; reconsiderar se evidência justificar comparação | Regras sintéticas são o único baseline disponível. | Sim |

**Open questions:** none requiring a design decision; missing business inputs and pilot authorization are explicit T7 blockers, not assumed facts.

## User Stories

### P1: Reproduzir a demo ⭐ MVP

**User Story**: Como avaliador acadêmico, quero executar o núcleo e a interface seguindo passos documentados para reproduzir os resultados funcionais.

**Acceptance Criteria**:

1. WHEN uma pessoa executa os comandos de núcleo numa cópia limpa sem `node_modules` com Node.js 24 THEN o CLI SHALL produzir PASS com 14/14 rotas, 10/10 fallbacks e 4/4 elegibilidades. (FINAL-01)
2. WHEN uma pessoa compara a saída do CLI com `docs/avaliacao-demo.json` THEN os bytes SHALL ser idênticos. (FINAL-02)
3. WHERE a pessoa opta pelos testes browser THEN a documentação SHALL indicar `npm ci`, Chromium correspondente a `playwright-core` 1.66.0 e um servidor separado na porta escolhida, com `BASE_URL` correspondente. (FINAL-03)
4. WHERE a pessoa opta pelo check de PDF THEN a documentação SHALL prescrever execução numa cópia descartável com DejaVu e dependências Python, sem instalação privilegiada do sistema. (FINAL-04)

### P2: Preparar avaliação de piloto, sem executar piloto

**User Story**: Como avaliador acadêmico, quero um plano que explicite lacunas e gates para não confundir a demo com autorização empresarial.

**Acceptance Criteria**:

1. IF o plano acadêmico de piloto for entregue THEN ele SHALL definir baseline e comparação equivalente, primeira resposta útil, resolução/recontato numa janela definida, satisfação com taxa de resposta, custo total por resolução incluindo atendimento humano, riscos, responsáveis e critérios de interrupção sem inventar dados empresariais. (FINAL-05)
2. IF não houver autorização, finalidade, acesso, retenção e descarte aprovados THEN o plano SHALL bloquear uso de dados reais e execução do piloto. (FINAL-06)

### P2: Registrar decisão sobre LLM

**User Story**: Como avaliador acadêmico, quero registrar se há justificativa para avançar com LLM agora, sem pressupor que ela precise ser implementada.

**Acceptance Criteria**:

1. WHEN a decisão T8 for documentada THEN ela SHALL registrar não adotar LLM agora, pois não há evidência empresarial que justifique comparação com o baseline por regras. (FINAL-07)
2. IF evidência futura justificar uma comparação THEN a decisão SHALL exigir benchmark comum, revisão humana e controles de segurança antes de qualquer adoção. (FINAL-08)

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
| --- | --- | --- | --- |
| FINAL-01 | P1 | Implemented | Verified (independent) |
| FINAL-02 | P1 | Implemented | Verified (independent) |
| FINAL-03 | P1 | Implemented | Verified (independent) |
| FINAL-04 | P1 | Implemented | Verified (independent) |
| FINAL-05 | P2 | Implemented | Verified (independent) |
| FINAL-06 | P2 | Implemented | Verified (independent) |
| FINAL-07 | P2 | Implemented | Verified (independent) |
| FINAL-08 | P2 | Implemented | Verified (independent) |

**Coverage:** 8/8 critérios verificados independentemente; evidências detalhadas em [`validation.md`](validation.md). Resultado limita-se à entrega acadêmica e à reprodução descrita, sem alegação de eficácia empresarial.

## Success Criteria

- [x] Núcleo T5 reproduzido numa cópia limpa sem dependências instaladas.
- [x] Plano T7 acadêmico entregue com NO-GO explícito; execução empresarial continua bloqueada até autorização e dados necessários.
- [x] Decisão T8 documentada: não adotar LLM agora; nenhuma implementação ou benchmark de LLM implícito.

**Estado de release:** QA independente PASS; publicação final T12 aguarda push normal e confirmação do SHA remoto.
