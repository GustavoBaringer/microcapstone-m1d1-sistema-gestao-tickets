# Checklist de execução

**Estado:** T2 publicada; T3 validada independentemente (12/12 critérios; 3/3 mutantes mortos); T4 validada independentemente (23/23 critérios; 6/6 mutantes mortos); T5 validada independentemente (11/11 critérios); T6–T8 validadas independentemente em 8/8 critérios no fechamento final. T1–T8 e T9–T11 concluídas como entregáveis acadêmicos; T12 publicação final autorizada, QA aprovado, push e confirmação do SHA remoto pendentes. T7 é plano acadêmico; piloto real NO-GO, sem coleta, integração, orçamento ou autorização empresarial. T8 decidiu não adotar LLM; nenhum benchmark foi feito. Este arquivo é a fonte única de estado.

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
   - **Verificação:** validação independente PASS em 12/12 critérios e 3/3 mutantes mortos. [Relatório](../.specs/features/t3-fallback/validation.md).
   - **Dependências:** T2.
   - **Arquivos criados/atualizados:** `web/src/App.tsx`, `web/src/styles.css`, `web/src/lib/resolve-route.ts`, `web/src/lib/resolve-route.test.mjs`, `web/scripts/check-flow.mjs`, `web/package.json`.

4. [x] **T4 — Ampliar temas e versionamento**
   - Catálogo sintético versionado para troca, entrega e reembolso; orientação usa somente política aprovada e explicitamente ativa. Vigência UTC, conflito, revogação e fallback são verificados.
   - Ciclo de revisão, aprovação, ativação e rollback documentado; rollback preserva o registro corrente de bloqueios.
    - **Verificação:** `npm run verify` e `npm test` passaram pelo autor; validação independente PASS em 23/23 critérios e 6/6 mutantes. [Relatório](../.specs/features/t4-politicas/validation.md).
    - **Documentos:** [especificação T4](../.specs/features/t4-politicas/spec.md), [ciclo e rollback](../docs/ciclo-de-politicas.md), [catálogo](../web/src/data/policy-catalog.json), [bloqueios](../web/src/data/policy-blocks.json).
   - **Dependências:** T2 e T3.
    - **Arquivos atualizados:** catálogo, registro de bloqueios, resolver, testes, UI e verificação browser em `web/`; especificação T4 e ciclo em `docs/`.

 5. [x] **T5 — Avaliar comportamento da demo**
   - Medir casos com rota esperada / total.
   - Medir fallbacks corretos / casos que exigem fallback.
   - Medir orientações em versão vigente / orientações totais.
      - **Verificação:** CLI Node.js headless e testes nativos. Gates do autor (`npm run verify`, `npm test`, gate da spec e testes T5) passaram; validação independente PASS em 11/11 critérios. Baseline 14/14 rotas, 10/10 fallbacks e 4/4 elegibilidades. [Relatório independente](../.specs/features/t5-avaliacao/validation.md). Saída determinística; eventos de benchmark sintético, sem dados de clientes. Sem alegações empresariais.
   - **Dependências:** T2, T3 e T4.
      - **Arquivos atualizados:** `.specs/features/t5-avaliacao/spec.md`, [validação independente](../.specs/features/t5-avaliacao/validation.md), `web/scripts/evaluate.mjs`, `web/scripts/evaluate.test.mjs`, `web/scripts/evaluation-cases.json`, `web/package.json`, `web/README.md`, `docs/avaliacao-demo.json`.

 6. [x] **T6 — Tornar a demo reproduzível**
   - Registrar pré-requisitos e passos de execução após stack definida.
   - Registrar como executar a verificação e interpretar seus limites.
   - Distinguir claramente funcionamento sintético de hipótese de negócio.
     - **Verificação:** fresh verifier PASS: CLI, 26 testes nativos, comparação byte a byte, `npm ci`, `npm run verify`, browser e PDF de seis páginas A4 passaram na cópia isolada; limites do download do headless shell estão no [relatório](../.specs/features/conclusao-capstone/validation.md). Guia documenta UI/browser opcional e PDF somente em cópia descartável.
   - **Dependências:** T1 a T5.
     - **Arquivos atualizados:** `docs/reproducao.md`, `web/README.md` (setup), `.nvmrc`, `.specs/features/conclusao-capstone/spec.md`.

 7. [x] **T7 — Entregar plano acadêmico de piloto (execução empresarial NO-GO)**
    - O plano organiza requisitos, métricas e gates futuros; dados empresariais desconhecidos permanecem marcados como pendentes, sem responsáveis nomeados ou aprovação presumida.
    - O piloto real não foi executado nem autorizado. Não coletar dados nem iniciar integração sem as aprovações listadas no plano.
     - **Verificação:** plano acadêmico entregue; fresh verifier confirmou o contrato documental (FINAL-05/06). Todas as lacunas e gates reais permanecem explícitos; piloto real NO-GO.
    - **Dependências:** nenhuma para a entrega acadêmica; execução empresarial continua bloqueada por levantamento, autorização e aprovação.
    - **Arquivos atualizados:** `docs/plano-piloto.md`, `.specs/features/conclusao-capstone/spec.md`.

 8. [x] **T8 — Decidir sobre avaliação opcional de LLM**
    - Decisão desta entrega: não adotar nem implementar LLM agora; evidência disponível não justifica comparação com as regras.
    - Nenhum benchmark, SDK, RAG ou custo de inferência foi executado ou medido.
    - Reconsiderar somente com evidência autorizada, baseline, benchmark comum, revisão humana e gates de segurança.
     - **Verificação:** decisão documentada; fresh verifier confirmou FINAL-07/08. Não implica adoção ou experimento.
    - **Dependências:** decisão acadêmica concluída; qualquer comparação futura exige T7 e autorizações.
    - **Arquivos atualizados:** `docs/decisao-llm.md`, `.specs/features/conclusao-capstone/spec.md`.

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
      - **Arquivos publicados:** alterações autorizadas de T2 e relatório independente aprovado; artefatos locais e segredos excluídos.

 11. [x] **T11 — Publicar T3 e T4 validadas**
    - Publicar os commits locais pendentes de T3 e T4 por push normal para `main`, sem reescrever histórico.
     - **Verificação:** validação independente PASS e gate de estado aprovado antes da publicação; push normal confirmado, `origin/main` igual ao SHA final local.
     - **Dependências:** T3 e T4 validadas independentemente; autorização de publicação concedida para este release.

 12. [ ] **T12 — Publicar fechamento acadêmico T5–T8**
     - Fresh verifier PASS (8/8 critérios) e gate de estado aprovados; falta somente publicar e confirmar o SHA remoto.
     - Publicar commits locais pendentes com push normal, sem reescrever histórico; confirmar o SHA remoto antes de marcar concluída.
     - **Dependências:** verificação independente final e aprovação de publicação após QA.
