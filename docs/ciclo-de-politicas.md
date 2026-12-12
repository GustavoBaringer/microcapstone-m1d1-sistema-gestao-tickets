# Ciclo de vida das políticas (T4)

## Escopo e limites

O catálogo em [`web/src/data/policy-catalog.json`](../web/src/data/policy-catalog.json) e o registro de bloqueios em [`web/src/data/policy-blocks.json`](../web/src/data/policy-blocks.json) são fixtures JSON locais da demonstração. Não há persistência, administração, autenticação ou integração com pedidos, pagamentos ou reembolsos. Os papéis de editor, revisor e operador abaixo são uma proposta de processo, não contas, permissões ou controles técnicos. Qualquer pessoa capaz de editar os arquivos pode alterá-los; separar os bloqueios não protege contra edição maliciosa do repositório ou do navegador.

Os tópicos suportados são `exchange`, `delivery` e `refund`. A identidade é o par exato `(id, version)`; versões são opacas. Datas são UTC canônicas `YYYY-MM-DDTHH:mm:ss.sssZ`; vigência usa `[validFrom, validUntil)`, com `null` sem encerramento. A resolução só usa uma ativação explícita e falha para atendimento humano simulado se houver estrutura inválida ou qualquer bloqueio aplicável.

## Fluxo proposto

1. **Rascunho (`draft`) — editor:** criar uma nova identidade de versão, preencher fonte e resposta sintéticas e definir datas válidas. Uma identidade existente não pode ser reutilizada com conteúdo diferente.
2. **Revisão (`review`) — revisor:** conferir tópico, conteúdo, limites da demonstração, datas UTC e identidade. Uma política em revisão nunca orienta visitantes.
3. **Aprovação (`approved`) — revisor:** somente conteúdo revisado passa a aprovado. Alterar fonte ou resposta de uma política aprovada exige criar outra versão e repetir revisão; não sobrescrever a aprovada.
4. **Ativação explícita — operador:** alterar a referência de ativação do tópico para o par `(id, version)` aprovado e elegível. Não existe ativação agendada nem seleção automática da versão mais recente. Referências múltiplas ou conflito declarado bloqueiam o tópico até revisão explícita.
5. **Revogação — operador:** adicionar o par ao registro corrente `policy-blocks.json`. O bloqueio é independente do catálogo e prevalece mesmo se a política permanecer ativa. Revogar não apaga a política nem autoriza reativação por rollback.

Os arquivos iniciais são fixtures felizes da demo: uma política aprovada e explicitamente ativa por tópico, válida desde `2026-01-01T00:00:00.000Z`, sem fim. Não representam regras comerciais reais.

## Rollback manual e verificável

Rollback é uma alteração controlada da referência ativa, não restauração de um snapshot antigo:

1. Leia e guarde o catálogo e o registro de bloqueios correntes; identifique uma versão anterior existente do mesmo tópico.
2. Confirme que a candidata está aprovada, dentro da vigência e ausente do registro corrente de revogações; confirme também que não há conflito declarado para o tópico.
3. Faça uma cópia de trabalho do catálogo corrente e altere **somente** a entrada de `active` daquele tópico para a identidade exata da candidata. Não remova, reordene ou reescreva políticas.
4. Resolva o tópico solicitado com essa cópia, o registro de bloqueios corrente e um `now` fixo dentro da vigência. Aceite a candidata somente se o resultado for `orientation` e devolver exatamente o par solicitado.
5. Compare as políticas e o registro de bloqueios antes e depois: as políticas devem permanecer iguais e o registro de bloqueios deve permanecer inalterado. Se a candidata estiver revogada, expirada, não aprovada ou em conflito, mantenha o fallback humano; não contorne o bloqueio.
6. Depois da revisão, a mudança operacional proposta é publicar a cópia do catálogo preservando o arquivo corrente de bloqueios. A demo não fornece ferramenta de publicação ou persistência.

Não restaure um JSON histórico completo nem use `git reset` para rollback: isso pode apagar revogações adicionadas depois do snapshot. O teste `manual rollback changes only an active reference and retains current revocation blocks` exercita a cópia, a referência exata, os gates e a imutabilidade das fixtures.

## Fora desta fase

Não há administração UI, autenticação/ACL, armazenamento transacional, auditoria, métricas, integração empresarial ou revisão operacional real. Esses limites não devem ser tratados como prontidão para produção nem como evidência de resultado empresarial.
