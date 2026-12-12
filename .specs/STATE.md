# Estado das especificações

## Decisões

- **AD-001 — Stack da demonstração:** React, TypeScript, Vite, Tailwind e conteúdo sintético em JSON local; sem backend, banco ou LLM. Escopo acadêmico apenas, não plataforma empresarial. Confirmada em `docs/arquitetura.md`.

## Handoff

- **T2 — Primeiro fluxo guiado:** implementação e validação independente concluídas; 9/9 critérios passaram e 5/5 mutantes foram mortos. Relatório: `.specs/features/t2-primeiro-fluxo/validation.md`.
- Especificação: `.specs/features/t2-primeiro-fluxo/spec.md`.
- Backlog canônico e status das tarefas: `tasks/todo.md`. Não duplicar aqui.
- **T3 — Fallback humano e entradas inválidas:** implementação completa pelo designer/integrador; `npm run verify` e `npm test` passaram pelo implementador, incluindo domínio e browser. Verificação independente pendente.
- Especificação T3: `.specs/features/t3-fallback/spec.md`.
- **Handoff:** T2 permanece validada e publicada em `main` (T10 concluída). T3 foi verificada localmente; o próximo passo é verificação independente, sem iniciar T4 automaticamente.
