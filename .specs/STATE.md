# Estado das especificações

## Decisões

- **AD-001 — Stack da demonstração:** React, TypeScript, Vite, Tailwind e conteúdo sintético em JSON local; sem backend, banco ou LLM. Escopo acadêmico apenas, não plataforma empresarial. Confirmada em `docs/arquitetura.md`.
- **AD-003 — Fechamento acadêmico:** usuário autorizou concluir T6–T8 e publicar o capstone após QA final. T7 é plano acadêmico, não autorização ou execução de piloto real; fatos empresariais e uso de dados reais permanecem sem confirmação. T8 pode decidir não adotar LLM; não exige implementação.

## Handoff

- **T2 — Primeiro fluxo guiado:** implementação e validação independente concluídas; 9/9 critérios passaram e 5/5 mutantes foram mortos. Relatório: `.specs/features/t2-primeiro-fluxo/validation.md`.
- Especificação: `.specs/features/t2-primeiro-fluxo/spec.md`.
- Backlog canônico e status das tarefas: `tasks/todo.md`. Não duplicar aqui.
- **T3 — Fallback humano e entradas inválidas:** implementação concluída; validação independente PASS, 12/12 critérios e 3/3 mutantes mortos. Relatório: `.specs/features/t3-fallback/validation.md`.
- Especificação T3: `.specs/features/t3-fallback/spec.md`.
- **T4 — Catálogo de políticas:** implementação, UI, fixtures e documentação concluídas; `npm run verify` e `npm test` passaram pelo autor. Validação independente PASS em 23/23 critérios e 6/6 mutantes; relatório: `.specs/features/t4-politicas/validation.md`. Contrato: `.specs/features/t4-politicas/spec.md`; ciclo/rollback: `docs/ciclo-de-politicas.md`.
- **Handoff:** T2, T3 e T4 estão publicadas em `main`; T3 e T4 têm validação independente PASS. T5 implementada e validada independentemente PASS em 11/11 critérios; relatório `.specs/features/t5-avaliacao/validation.md`. Baseline sintético: 14/14 rotas, 10/10 fallbacks e 4/4 elegibilidades. T6 documentação escrita e reprodução do autor PASS numa cópia sem `node_modules`; validação independente do conjunto final pendente. T7 plano acadêmico entregue em `docs/plano-piloto.md`, com NO-GO para piloto real; dados, responsáveis e autorizações empresariais permanecem desconhecidos. T8 decisão entregue em `docs/decisao-llm.md`: não adotar LLM nesta entrega; nenhum benchmark foi executado. T1–T8 e T9–T11 entregues; T12 publicação final pendente de fresh verifier e gate. Não iniciar implementação de produto nem publicar antes do QA.
