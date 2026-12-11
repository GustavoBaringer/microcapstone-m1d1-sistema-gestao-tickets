# Checklist de execução

**Estado:** documentação e planejamento, com a fatia local T2 implementada. A primeira validação independente apontou gaps em FLOW-05/06; checks corrigidos aguardam revalidação. T1, T2 e T9 concluídas; T3–T8 e T10 permanecem pendentes. Este arquivo é a fonte única de estado.

1. [x] **T1 — Definir formato e stack**
   - Formato Web simples e stack React + TypeScript, Vite e Tailwind aprovados; políticas sintéticas em JSON, sem backend, banco ou LLM no MVP.
   - A escolha se aplica apenas à demonstração acadêmica, não à plataforma empresarial.
   - **Verificação:** decisão aprovada e registrada em `docs/arquitetura.md` antes do início da implementação T2.
   - **Dependências:** nenhuma.
   - **Arquivos atualizados:** `docs/arquitetura.md`.

2. [x] **T2 — Implementar primeiro fluxo guiado**
   - Uma opção conduz deterministicamente à orientação sintética esperada, com fonte e versão identificadas.
   - O fluxo não usa dados nem integrações reais; permite voltar e repetir, com operação por teclado.
   - **Verificação do implementador:** `npm run verify` (typecheck/build) e `npm test` passaram; o teste também passou com CWD temporário sem `shots/` preexistente. A primeira validação independente apontou gaps FLOW-05/06; checks corrigidos e testados localmente aguardam revalidação independente.
   - **Dependências:** T1.
   - **Arquivos criados/atualizados:** `web/src/`, `web/scripts/`, `web/package.json`, `web/package-lock.json`, `web/README.md`.

3. [ ] **T3 — Implementar fallback e entradas inválidas**
   - Entrada inválida, regra ausente ou necessidade humana seguem fallback seguro.
   - Mensagem de encaminhamento informa: “Esta é uma simulação. Nenhuma solicitação foi enviada.”
   - Não afirmar consulta de pedido, ação financeira ou criação de chamado.
   - **Verificação esperada:** casos válidos e inválidos confirmam rota; fallback não simula operação real.
   - **Dependências:** T2.
    - **Arquivos a criar/atualizar:** código e casos sintéticos futuros; não criados nesta etapa.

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

10. [ ] **T10 — Publicar a entrega final T2**
    - Aguardar PASS do verificador independente após as correções FLOW-05/06 e aprovação do gate de commit.
    - Criar o commit de entrega e fazer push normal para `main`, sem force push.
    - **Verificação esperada:** gate de commit aprovado e SHA remoto de `main` igual ao commit local após push.
    - **Dependências:** revalidação independente PASS e gate do parent.
    - **Arquivos a publicar:** alterações autorizadas de T2; não incluir `.specs/features/t2-primeiro-fluxo/validation.md`.
