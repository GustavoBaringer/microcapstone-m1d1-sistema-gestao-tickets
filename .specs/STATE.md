# Estado das especificações

## Decisões

- **AD-001 — Stack da demonstração:** React, TypeScript, Vite, Tailwind e conteúdo sintético em JSON local; sem backend, banco ou LLM. Escopo acadêmico apenas, não plataforma empresarial. Confirmada em `docs/arquitetura.md`.

## Handoff

- **T2 — Primeiro fluxo guiado:** implementação e validação independente concluídas; 9/9 critérios passaram e 5/5 mutantes foram mortos. Relatório: `.specs/features/t2-primeiro-fluxo/validation.md`.
- Especificação: `.specs/features/t2-primeiro-fluxo/spec.md`.
- Backlog canônico e status das tarefas: `tasks/todo.md`. Não duplicar aqui.
- **T3 — Fallback humano e entradas inválidas:** implementação concluída; validação independente PASS, 12/12 critérios e 3/3 mutantes mortos. Relatório: `.specs/features/t3-fallback/validation.md`.
- Especificação T3: `.specs/features/t3-fallback/spec.md`.
- **T4 — Catálogo de políticas:** implementação, UI, fixtures e documentação concluídas; `npm run verify` e `npm test` passaram pelo autor. Validação independente PASS em 23/23 critérios e 6/6 mutantes; relatório: `.specs/features/t4-politicas/validation.md`. Contrato: `.specs/features/t4-politicas/spec.md`; ciclo/rollback: `docs/ciclo-de-politicas.md`.
- **Handoff:** T2 permanece publicada; T3 e T4 estão validadas independentemente. T11 registra a publicação local pendente de T3/T4; T5 é a próxima etapa funcional planejada e não foi iniciada.
