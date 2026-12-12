# T3 — Fallback humano e entradas inválidas

## Problem Statement

A demonstração T2 tem um fluxo sintético de troca, mas ainda não encaminha escolhas desconhecidas ou pedidos de atendimento humano para um estado de fallback explícito. T3 adiciona esse estado simulado sem enviar solicitações nem alterar a orientação e os dados da T2.

## Goals

- Roteamento determinístico por uma função de domínio que aceita entrada desconhecida.
- Tornar visível o fallback humano simulado, mantendo reset e acessibilidade por teclado.
- Manter a demonstração sintética, sem integração de suporte.

## Out of Scope

| Feature | Reason |
|---|---|
| Contato, ticket, fila, SLA ou envio real | Não há integração empresarial autorizada |
| Chat livre, coleta de dados ou consulta de pedido | Não faz parte deste fluxo local e sintético |
| Novas categorias, políticas ou controle de vigência | Reservados para T4 |
| Mudanças visuais além dos estados e ações especificados | A implementação visual é responsabilidade da lane de UI |

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
|---|---|---|---|
| Entrada do roteador | Somente a string exata `exchange` seleciona `exchange`; `human` e qualquer outro valor selecionam `human` | Opção desconhecida ou regra ausente deve falhar em direção ao humano, sem inferência de linguagem natural | Sim |
| Mensagem de fallback | Texto fixo de simulação definido nos critérios | Não há canal real para confirmar atendimento | Sim |
| Estado inicial | `start` é estado de interface/reset, não uma opção da API do roteador | Mantém o domínio limitado a `exchange` ou `human` | Sim |
| Aviso existente | Manter “Esta é uma simulação. Nenhuma solicitação foi enviada.” uma vez em cada estado | Evita alegar operação real | Sim |

**Open questions:** none.

## User Stories

### P1: Encaminhar para atendimento humano simulado ⭐ MVP

**User Story**: Como visitante da demonstração, quero pedir atendimento humano ou receber fallback para entradas não reconhecidas para ver claramente o limite do fluxo automatizado sem confundi-lo com um contato real.

**Why P1**: É o caminho de segurança necessário quando a opção não corresponde ao fluxo T2.

**Acceptance Criteria** (each line is one EARS pattern):

1. WHEN `resolveRoute` recebe a string exata `exchange` THEN the system SHALL retornar `exchange`.
2. WHEN `resolveRoute` recebe a string exata `human` THEN the system SHALL retornar `human`.
3. IF `resolveRoute` recebe qualquer outro valor, inclusive `null`, `undefined`, número, objeto, array, string vazia, espaços ou chave semelhante a propriedade de protótipo, THEN the system SHALL retornar `human`.
4. WHEN a pessoa seleciona “Falar com uma pessoa” no início ou na orientação T2 THEN the system SHALL mostrar o título “Atendimento humano simulado” e o texto “Em uma operação real, este caso seria direcionado ao suporte humano.”.
5. WHILE o estado humano estiver visível, the system SHALL mostrar o botão “Voltar ao início” e não oferecer outra ação para encaminhar novamente.
6. WHILE qualquer um dos estados inicial, orientação T2 ou atendimento humano estiver visível, the system SHALL mostrar exatamente uma ocorrência do aviso “Esta é uma simulação. Nenhuma solicitação foi enviada.”.
7. WHILE o estado inicial estiver visível, the system SHALL oferecer apenas as ações “Como funciona a troca?” e “Falar com uma pessoa”, além do link de início existente.
8. WHILE a orientação T2 estiver visível, the system SHALL oferecer apenas as ações “Voltar ao início” e “Falar com uma pessoa”, além do link de início existente, preservando resposta e proveniência da política T2.
9. WHEN a pessoa seleciona “Voltar ao início” a partir da orientação T2 ou do atendimento humano THEN the system SHALL retornar ao início e limpar o estado anterior.
10. The system SHALL não exibir formulários ou outros controles interativos, não armazenar dados e não fazer chamadas de negócio a serviços externos ou same-origin.
11. The system SHALL permitir alcançar e ativar os controles semânticos por teclado.
12. The system SHALL apresentar os três estados sem overflow horizontal nas larguras 390, 768 e 1440 px.

**Independent Test**: Executar o teste de domínio com `node --test src/lib/resolve-route.test.mjs`. Na integração de UI, percorrer os três estados, selecionar fallback e reset por teclado, validar controles, aviso e cópia literais, chamadas e dimensões.

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
|---|---|---|---|
| FALLBACK-01 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |
| FALLBACK-02 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |
| FALLBACK-03 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |
| FALLBACK-04 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |
| FALLBACK-05 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |
| FALLBACK-06 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |
| FALLBACK-07 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |
| FALLBACK-08 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |
| FALLBACK-09 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |
| FALLBACK-10 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |
| FALLBACK-11 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |
| FALLBACK-12 | P1: Encaminhar para atendimento humano simulado | Implemented | Verified (independent) |

**Coverage:** 12 requirements; 12 mapped to T3; 0 unmapped. All 12 passed independent verification; three discrimination mutants were killed. See `.specs/features/t3-fallback/validation.md`.

## Verification

`node --test src/lib/resolve-route.test.mjs` passes 1 table-driven test covering 15 inputs. The implementer's `npm test` passes the domain and browser checks against the refreshed Vite server, including all three UI states and the alternative JSON fixture probe. The independent verifier passed 12/12 criteria and killed 3/3 mutants; evidence is in `.specs/features/t3-fallback/validation.md`.

## Success Criteria

- Exact input `exchange` selects the existing T2 route; all other inputs fall back to `human`.
- Human fallback is visibly simulated and can return to the initial state.
- No real support action, data collection, storage, or business request is made.
- Existing T2 behavior and browser checks remain intact after UI integration.
