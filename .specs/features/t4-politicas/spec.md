# T4 — Catálogo de políticas versionadas

## Problem Statement

A demonstração hoje depende de uma única política de troca. T4 estabelece catálogo sintético versionado para troca, entrega e reembolso, com ativação explícita e bloqueios de segurança. Um tema sem política elegível deve terminar em orientação humana simulada, nunca em versão antiga escolhida automaticamente.

## Goals

- Resolver uma opção de tema apenas contra uma referência ativa e uma política estruturalmente válida.
- Aplicar bloqueios de conflito, revogação, aprovação e vigência em ordem determinística.
- Documentar o ciclo de revisão e um rollback que preserve o registro corrente de revogações.

## Out of Scope

| Feature | Reason |
|---|---|
| Interface de administração, persistência ou operação real de políticas | O catálogo é JSON sintético local; esta fase não adiciona backend |
| Login, ACL, papéis autenticados ou proteção contra edição no navegador/repositório | A demo cliente não é fronteira de segurança de produção |
| Ativação agendada, ordenação semântica de versões ou escolha automática de “latest” | Ativação é explícita e versão é identificador opaco |
| Novos temas, além de troca, entrega e reembolso | Escopo fechado desta fase |
| Métricas de negócio ou fluxo de piloto | Reservados a fases posteriores |

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
|---|---|---|---|
| Tópicos aceitos | `exchange`, `delivery`, `refund` | Lista fechada e compartilhada entre dados e API | Sim |
| Estados de publicação | `draft`, `review`, `approved`; apenas `approved` pode orientar | Rascunho e revisão não são conteúdo público ativo | Sim |
| Identidade e ordenação | Identidade é o par exato `(id, version)`; versão é opaca e nunca ordenada | Evita inferir precedência sem regra | Sim |
| Datas e intervalo | Datas UTC ISO canônicas com milissegundos; intervalo `[validFrom, validUntil)`, `null` significa sem fim | Define limites reproduzíveis e comparáveis | Sim |
| Estrutura inválida | Qualquer estrutura malformada em catálogo ou bloqueios invalida toda resolução de tópico | Corrupção de configuração deve falhar fechada | Sim |
| Conflitos | Declaração para o tópico ou mais de uma ativação para o mesmo tópico bloqueia esse tópico | Não existe seleção automática entre políticas concorrentes | Sim |
| Rollback | Copiar o catálogo corrente e alterar somente a ativação para uma versão anterior elegível; manter os bloqueios correntes | Revogações não podem ser apagadas por restauração de snapshot | Sim |

**Open questions:** none.

## User Stories

### P1: Obter orientação da política explicitamente ativa ⭐ MVP

**User Story**: Como visitante da demonstração, quero receber a versão sintética explicitamente ativa para o tema escolhido, ou um fallback simulado quando ela não puder ser usada, para que uma política antiga ou bloqueada nunca seja escolhida silenciosamente.

**Why P1**: O catálogo só é seguro se resolução e fallback forem determinísticos para dados válidos, inválidos e bloqueados.

**Acceptance Criteria** (each line is one EARS pattern):

1. WHEN `resolveRoute` recebe `human` THEN the system SHALL retornar `{ route: "human", reason: "requested" }` antes de validar relógio ou dados.
2. WHEN `resolveRoute` recebe exatamente um dos tópicos `exchange`, `delivery` ou `refund` THEN the system SHALL avaliar somente esse tópico.
3. IF a entrada não for exatamente um tópico aceito nem `human` THEN the system SHALL retornar fallback `unknown_option`, sem coerção ou trim.
4. IF `now` não for número finito inteiro dentro dos limites aceitos por `Date` THEN the system SHALL retornar fallback `invalid_clock` antes de validar dados.
5. IF catálogo ou bloqueios não tiverem formato íntegro THEN the system SHALL retornar fallback `invalid_data` para qualquer tópico.
6. IF o tópico solicitado estiver em `conflictedTopics` ou tiver mais de uma ativação THEN the system SHALL retornar fallback `conflict`.
7. IF não houver ativação para o tópico THEN the system SHALL retornar fallback `missing_activation`.
8. IF a ativação não apontar para uma política existente do mesmo tópico THEN the system SHALL retornar fallback `missing_policy`.
9. IF a identidade ativa estiver em `revoked` THEN the system SHALL retornar fallback `revoked` antes de avaliar estado ou vigência.
10. IF a política ativa não estiver `approved` THEN the system SHALL retornar fallback `not_approved`.
11. IF `now` preceder `validFrom` THEN the system SHALL retornar fallback `not_yet_valid`.
12. IF `validUntil` não for `null` e `now` for igual ou posterior a esse limite THEN the system SHALL retornar fallback `expired`.
13. WHEN a política ativa passar todos os bloqueios THEN the system SHALL retornar `orientation` com o tópico e a política validada, preservando os valores originais dos campos string.
14. The system SHALL não ordenar versões, escolher outra política ou consultar versão anterior quando a ativação explícita for inelegível.
15. The system SHALL não modificar catálogo ou bloqueios recebidos; uma falha nunca deve retornar uma política.
16. WHEN uma versão anterior elegível for ativada manualmente em cópia do catálogo THEN the system SHALL resolver somente essa identidade, mantendo inalterados os bloqueios correntes; uma versão revogada continua bloqueada.
17. WHEN o visitante selecionar um dos botões `Como funciona a troca?`, `Como funciona a entrega?` ou `Como funciona o reembolso?` e a resolução for `orientation` THEN the system SHALL renderizar somente `resolution.policy.response`, `source`, `id` e `version`, sem alterar seus valores. Os valores esperados e controlados desta fase são:
    - `exchange`, `POL-TROCA-DEMO` versão `1.0.0`, fonte `Política fictícia de trocas`, resposta `Nesta loja fictícia, a troca começa pela conferência do comprovante de compra e das condições do produto. A análise e a autorização são feitas por uma pessoa. Esta demonstração não recebe documentos nem cria solicitações.`
    - `delivery`, `POL-ENTREGA-DEMO` versão `1.0.0`, fonte `Política fictícia de entrega`, resposta `Nesta loja fictícia, informações sobre entrega são orientações gerais. Para verificar um pedido específico, seria necessário consultar o sistema da loja com acesso autorizado. Esta demonstração não consulta pedidos nem informa uma situação real de entrega.`
    - `refund`, `POL-REEMBOLSO-DEMO` versão `1.0.0`, fonte `Política fictícia de reembolso`, resposta `Nesta loja fictícia, um pedido de reembolso depende da análise da compra e das condições aplicáveis por uma pessoa. Esta demonstração apenas explica esse fluxo, não autoriza pagamentos, não calcula valores e não inicia reembolsos.`
    Os valores de troca preservam literalmente a fixture T2 `exchange-policy.json`; os demais são os valores aprovados para T4, identificados pelo par exato `(id, version)`, não por qualquer fixture selecionada durante o teste.
18. IF a resolução for `human`, inclusive para fixture de navegador com política ativa expirada, revogada ou em conflito, THEN the system SHALL exibir o estado T3 com o texto `ATENDIMENTO SIMULADO`, título `Atendimento humano simulado` e mensagem `Em uma operação real, este caso seria direcionado ao suporte humano.`, sem exibir resposta, fonte, ID ou versão da política bloqueada. A UI não precisa expor o motivo técnico do fallback.
19. The system SHALL manter, em cada estado visível, uma única ocorrência de cada aviso `Demonstração acadêmica` e `Dados e políticas fictícios`, do aviso de painel `Esta é uma simulação. Nenhuma solicitação foi enviada.` e do rodapé `DEMONSTRAÇÃO DE FLUXO DETERMINÍSTICO` / `CONTEÚDO SINTÉTICO · SEM OPERAÇÃO REAL`.
20. The system SHALL usar controles semânticos operáveis por teclado para seleção e navegação, sem exigir ponteiro, e manter ações de transição restritas a: início → qualquer dos três temas ou atendimento humano; orientação → início ou atendimento humano; atendimento humano → início.
21. WHEN o visitante acionar `Voltar ao início` THEN the system SHALL retornar ao estado inicial sem conservar orientação ou metadados da seleção anterior; WHEN acionar `Falar com uma pessoa` THEN the system SHALL exibir o estado humano T3.
22. The system SHALL renderizar sem overflow horizontal nas larguras de viewport de 390 px, 768 px e 1440 px, em estado inicial, orientação e atendimento humano, e preservar um único link de marca existente para `#inicio`.
23. The system SHALL manter a demonstração sintética e local, sem adicionar interface de administração, formulários para dados pessoais, armazenamento de dados pessoais, nem serviços de negócio de mesma ou outra origem. Os limites de segurança T2/T3 permanecem: nenhuma solicitação, consulta ou ação real; não declarar CSP, backend ou regras comerciais que não existam.

**Independent Test**: Executar `node --test src/lib/resolve-route.test.mjs` contra fixtures JSON locais e relógio fixo. Asserções literais devem cobrir as razões e precedências da cascata, fronteiras UTC, três tópicos, configuração malformada e rollback de fixture sem mutação. Os critérios 17–23 exigem testes independentes da UI integrada, incluindo conteúdo contra os valores controlados acima e estados válidos/fallback; testes de unidade do resolver não os satisfazem.

## Requirement Traceability

| Requirement ID | Story | Phase | Status |
|---|---|---|---|
| POLICY-01 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-02 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-03 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-04 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-05 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-06 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-07 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-08 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-09 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-10 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-11 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-12 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-13 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-14 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-15 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-16 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-17 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-18 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-19 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-20 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-21 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-22 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |
| POLICY-23 | P1: Obter orientação da política explicitamente ativa | Implemented | Verified (independent) |

**Coverage:** 23 requirements; 23 mapped to T4; 0 unmapped. Independent validation PASS: 23/23 criteria and 6/6 mutants killed (4 reused from round one, 2 fresh). See `.specs/features/t4-politicas/validation.md`.

## Success Criteria

- As três políticas iniciais são sintéticas, aprovadas e ativadas explicitamente.
- Toda razão de fallback tem resultado e precedência determinísticos.
- Testes demonstram fronteiras de validade e que rollback não apaga bloqueios correntes.
- Nenhuma interface de administração, persistência ou ação real foi adicionada.
