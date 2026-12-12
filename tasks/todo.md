# Checklist de execução

**Estado:** T2 publicada; T3 implementada localmente e verificada pelo implementador. Verificação independente de T3 pendente. T1, T2, T3, T9 e T10 concluídas; T4–T8 permanecem pendentes. Este arquivo é a fonte única de estado.

1. [x] **T1 — Definir formato e stack**
   - Formato Web simples e stack React + TypeScript, Vite e Tailwind aprovados; políticas sintéticas em JSON, sem backend, banco ou LLM no MVP.
   - A escolha se aplica apenas à demonstração acadêmica, não à plataforma empresarial.
   - **Verificação:** decisão aprovada e registrada em `docs/arquitetura.md` antes do início da implementação T2.
   - **Dependências:** nenhuma.
   - **Arquivos atualizados:** `docs/arquitetura.md`.

2. [x] **T2 — Implementar primeiro fluxo guiado**
   - Uma opção conduz deterministicamente à orientação sintética esperada, com fonte e versão identificadas.
   - O fluxo não usa dados nem integrações reais; permite voltar e repetir, com operação por teclado.
   - **Verificação:** checks do implementador passaram; validação independente PASS em 9/9 critérios e 5/5 mutantes mortos. [Relatório](../.specs/features/t2-primeiro-fluxo/validation.md).
   - **Dependências:** T1.
   - **Arquivos criados/atualizados:** `web/src/`, `web/scripts/`, `web/package.json`, `web/package-lock.json`, `web/README.md`.

3. [x] **T3 — Implementar fallback e entradas inválidas**
   - Roteador envia somente a opção exata `exchange` para troca; `human` e qualquer outro valor seguem para `human`.
   - A UI apresenta o estado “Atendimento humano simulado” e permite reset sem sugerir ticket, contato real ou operação financeira.
   - **Verificação do implementador:** `npm run verify` passou (designer); `npm test` passou com 15 casos de domínio, browser check dos três estados e prova da fixture JSON alternativa. Verificação independente pendente.
   - **Dependências:** T2.
   - **Arquivos criados/atualizados:** `web/src/App.tsx`, `web/src/styles.css`, `web/src/lib/resolve-route.ts`, `web/src/lib/resolve-route.test.mjs`, `web/scripts/check-flow.mjs`, `web/package.json`.

4. [ ] **T4 — Ampliar temas e versionamento**
   - Adicionar temas somente com conteúdo sintético, fonte identificada e versão.
   - Bloquear conteúdo vencido, revogado ou contraditório.
   - Documentar transições propostas de revisão, aprovação e ativação.
   - **Verificação esperada:** casos sintéticos cobrem versão vigente e conteúdo inelegível; nenhum rollback reativa política revogada.
   - **Dependências:** T2 e T3.
    - **Arquivos a criar/atualizar:** dados sintéticos e testes a definir após T1.

5. [ ] **T5 — Avaliar comportamento da demo**
   - Medir casos com rota esperada / total.
   - Medir fallbacks corretos / casos que exigem fallback.
   - Medir orientações em versão vigente / orientações totais.
    - **Verificação esperada:** resultados reproduzíveis nos casos sintéticos; uma alteração proposital de rota esperada faz a verificação falhar; eventos não contêm texto livre ou dados pessoais. Apresentar métricas como funcionais, não empresariais.
   - **Dependências:** T2, T3 e T4.
    - **Arquivos a criar/atualizar:** relatório ou saída de avaliação a definir após T1.

6. [ ] **T6 — Tornar a demo reproduzível**
   - Registrar pré-requisitos e passos de execução após stack definida.
   - Registrar como executar a verificação e interpretar seus limites.
   - Distinguir claramente funcionamento sintético de hipótese de negócio.
   - **Verificação esperada:** outra pessoa reproduz a execução e os resultados documentados.
   - **Dependências:** T1 a T5.
    - **Arquivos a criar/atualizar:** instruções de execução e testes a definir após T1.

7. [ ] **T7 — Desenhar eventual piloto empresarial**
   - Levantar gargalo, plataforma/canais, políticas, baseline, orçamento e responsáveis; nenhum desses dados está confirmado.
   - Definir primeira resposta útil, resolução/recontato com janela, satisfação e taxa de resposta, custo total por resolução incluindo humanos.
   - Confirmar autorização, finalidade, acesso, retenção e descarte antes de dados reais.
   - **Verificação esperada:** proposta de piloto com baseline e comparação equivalente, riscos e critérios de interrupção aprovados pelos responsáveis.
   - **Dependências:** levantamento empresarial; pode ocorrer em paralelo à demo e não bloqueia sua conclusão.
    - **Arquivos a criar/atualizar:** plano de piloto e avaliação de dados a definir; nenhum dado real autorizado por este checklist.

8. [ ] **T8 — Avaliar LLM opcionalmente**
   - Só propor se evidência justificar comparação com regras; manter desativada por padrão.
   - Comparar em benchmark comum com revisão humana e investigar falhas críticas de segurança.
   - Definir limites de custo/latência, fallback, supervisão e desligamento; dados reais requerem T7 e autorização separada.
   - **Verificação esperada:** decisão documentada de não avançar ou critérios acordados e verificados; ausência de falha observada não será tratada como prova de segurança.
    - **Dependências:** T5; também T7 e autorização se houver dados reais.
    - **Arquivos a criar/atualizar:** avaliação isolada a decidir; sem infraestrutura LLM aprovada.

9. [x] **T9 — Versionar e publicar documentação inicial**
   - Preparar somente os arquivos autorizados, excluindo material didático de origem e arquivos locais/segredos.
   - Fazer commit e push normal para a branch correta, sem reescrever histórico.
   - **Verificação:** escopo staged revisado; push confirmado em `main` e SHA remoto igual ao commit local.
    - **Dependências:** autorização explícita para publicação; independente de T1–T8.
    - **Arquivos a criar/atualizar:** metadados Git, `.gitignore` e este checklist.

10. [x] **T10 — Publicar a entrega final T2**
    - Com verificador independente PASS e gate de estado aprovados, criar o commit de entrega e fazer push normal para `main`, sem force push.
    - **Verificação:** gate de estado aprovado; push normal para `main` confirmado com SHA remoto igual ao commit local.
    - **Dependências:** validação independente e gate de estado aprovados.
    - **Arquivos a publicar:** alterações autorizadas de T2; não incluir `.specs/features/t2-primeiro-fluxo/validation.md`.
