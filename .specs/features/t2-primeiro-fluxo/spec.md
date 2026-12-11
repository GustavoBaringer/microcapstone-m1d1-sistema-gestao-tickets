# T2 — Primeiro fluxo guiado: troca

## Problem Statement

A demonstração acadêmica precisa mostrar uma opção guiada que leva a uma orientação conhecida, rastreável a conteúdo sintético. A T2 entrega somente o fluxo de troca, sem operação de loja real, para demonstrar comportamento determinístico e transparente.

## Goals

- Oferecer um único fluxo guiado de troca com resposta sintética aprovada.
- Exibir a origem e versão do conteúdo e deixar inequívoco que não houve solicitação real.
- Permitir repetir o fluxo sem estado residual e operar por teclado.

## Out of Scope

| Feature | Reason |
|---|---|
| Outros temas, entradas inválidas e fallback humano | T3 e T4; não fazem parte desta fatia |
| Consulta de pedido, formulário ou criação de ticket | Requer dados/integração real, explicitamente fora da demo |
| Login, pagamento, ação financeira ou backend | Não aprovado para demonstração |
| Chat livre, ML, LLM, métricas empresariais ou dashboard | Fora do fluxo T2 |
| Vigência, revogação e ciclo completo de aprovação | Reservado para T4 |

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
|---|---|---|---|
| Tema e interface | Um botão nativo “Como funciona a troca?” em português | T2 exige uma opção válida e o contrato fixa o tema | Sim |
| Conteúdo demonstrativo | Texto literal do contrato e metadados `POL-TROCA-DEMO`, “Política fictícia de trocas”, `1.0.0`, em JSON local | Conteúdo e versão são autorizados para a demo; não representam política empresarial | Sim |
| Avisos | Exibir literalmente “Demonstração acadêmica”, “Dados e políticas fictícios” e “Esta é uma simulação. Nenhuma solicitação foi enviada.” | Evita sugerir operação real | Sim |
| Estado e repetição | Estado somente em memória da interface; voltar limpa resposta e restaura início | Não há backend ou persistência de cliente | Sim |
| Responsividade e acesso | Testar larguras 390, 768 e 1440 px; controles semânticos operáveis por teclado | Valores e requisitos definidos pelo contrato | Sim |
| Dimensões não aplicáveis | Sem autenticação, limite de taxa, concorrência real, dependência externa, persistência, expiração de dados ou telemetria empresarial | Fatia local estática, sem contas, dados pessoais ou chamadas externas | Sim |

**Open questions:** none.

## User Stories

### P1: Consultar orientação fictícia de troca ⭐ MVP

**User Story**: Como visitante da demonstração, quero selecionar o fluxo de troca e ler uma orientação sintética com sua fonte e versão para entender o exemplo sem confundi-lo com um serviço real.

**Why P1**: É o primeiro fluxo vertical e único objetivo funcional da T2.

**Acceptance Criteria** (EARS):

1. FLOW-01 — WHEN a tela inicial é apresentada THEN the system SHALL mostrar os textos literais “Demonstração acadêmica” e “Dados e políticas fictícios” e o botão nativo “Como funciona a troca?”.
2. FLOW-02 — WHEN a pessoa seleciona “Como funciona a troca?” THEN the system SHALL mostrar exatamente: “Nesta loja fictícia, a troca começa pela conferência do comprovante de compra e das condições do produto. A análise e a autorização são feitas por uma pessoa. Esta demonstração não recebe documentos nem cria solicitações.”
3. FLOW-03 — WHILE a tela inicial ou a resposta estiver visível, the system SHALL mostrar “Esta é uma simulação. Nenhuma solicitação foi enviada.”.
4. FLOW-04 — WHILE a resposta estiver visível, the system SHALL identificar junto a ela a fonte “Política fictícia de trocas”, o ID `POL-TROCA-DEMO` e a versão `1.0.0` provenientes do JSON local.
5. FLOW-05 — The system SHALL obter o texto e metadados da resposta do conteúdo JSON local aprovado, sem alegar que descrevem política de empresa real.
6. FLOW-06 — The system SHALL não oferecer captura de dados pessoais/documentos, consulta de pedido, criação de ticket, ação financeira ou chamada a serviço/backend externo.
7. FLOW-07 — WHEN a pessoa seleciona “Voltar ao início” THEN the system SHALL retornar à tela inicial sem resposta acumulada e permitir repetir o mesmo fluxo.
8. FLOW-08 — The system SHALL permitir acesso e operação de todos os controles por teclado usando elementos semânticos.
9. FLOW-09 — The system SHALL apresentar o fluxo nas larguras 390, 768 e 1440 px sem rolagem horizontal da página.

**Independent Test**: Abrir a demonstração, navegar por teclado até o botão, ativar o fluxo, conferir texto, fonte/ID/versão e aviso; voltar ao início e repetir. Confirmar apresentação nas três larguras especificadas.

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
|---|---|---|---|
| FLOW-01 | P1: Consultar orientação fictícia de troca | Implemented | Verified (implementer) |
| FLOW-02 | P1: Consultar orientação fictícia de troca | Implemented | Verified (implementer) |
| FLOW-03 | P1: Consultar orientação fictícia de troca | Implemented | Verified (implementer) |
| FLOW-04 | P1: Consultar orientação fictícia de troca | Implemented | Verified (implementer) |
| FLOW-05 | P1: Consultar orientação fictícia de troca | Implemented | Verified (implementer) |
| FLOW-06 | P1: Consultar orientação fictícia de troca | Implemented | Verified (implementer) |
| FLOW-07 | P1: Consultar orientação fictícia de troca | Implemented | Verified (implementer) |
| FLOW-08 | P1: Consultar orientação fictícia de troca | Implemented | Verified (implementer) |
| FLOW-09 | P1: Consultar orientação fictícia de troca | Implemented | Verified (implementer) |

**Coverage:** 9 requirements; 9 mapped to T2; 0 unmapped. All nine are covered by `web/scripts/check-flow.mjs` and passed the implementer's checks. The first independent validation identified FLOW-05/06 gaps; strengthened checks now await independent revalidation. These statuses are not an independent review.

## Success Criteria

- A seleção única mostra somente a orientação sintética esperada e sua proveniência.
- O aviso de simulação aparece nos dois estados e repetir após voltar não acumula respostas.
- Nenhum dado pessoal ou operação/integração real é solicitado ou alegado.
- O fluxo passa a verificação executável mínima e continua utilizável por teclado nas larguras definidas.

## Verification

O implementador executou `npm run verify` (typecheck e build) e `npm test`. O teste Playwright-core afirma conteúdo e metadados JSON literais, visibilidade da resposta/proveniência/avisos, reset e repetição, percurso por Tab com ativação Enter/Space, ausência de formulários, erros no console, chamadas externas e armazenamento, e layout sem overflow em 390/768/1440 px. Não adicionar framework de teste por esta especificação. Evidência funcional e sintética não demonstra resultado empresarial. Verificação independente ainda pendente.
