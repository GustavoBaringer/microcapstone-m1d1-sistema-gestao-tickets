Entregável acadêmico concluído; nenhuma execução empresarial, integração ou contratação está autorizada por este documento.

# Plano de piloto empresarial — proposta condicionada

## Situação e evidências

**Status atual: NO-GO para qualquer execução empresarial.** Este documento descreve condições para uma eventual decisão futura; não é autorização, runbook aprovado nem evidência de piloto executado. Não coletar dados, configurar canal, integrar sistemas, publicar conteúdo ou expor clientes com base neste plano. O trabalho acadêmico está concluído, mas as confirmações e aprovações empresariais abaixo continuam pendentes.

Separar as evidências:

- **Fatos do enunciado:** cenário de e-commerce de médio porte, 25 mil solicitações por mês, resposta média em 9 horas e satisfação descrita qualitativamente como em queda. As 9 horas não são TMA, esforço humano nem tempo de resolução. O volume não informa quantos casos são elegíveis.
- **Demonstração acadêmica:** a avaliação T5 usa 14 casos sintéticos curados: 14/14 rotas, 10/10 fallbacks e 4/4 orientações elegíveis corretos. São verificações funcionais da demonstração determinística, não amostra representativa, telemetria, cobertura, ganho, redução de chamados ou resultado empresarial ([avaliação](avaliacao-demo.json); [arquitetura](arquitetura.md)).
- **Hipóteses e dados reais pendentes:** não há distribuição de demanda, baseline operacional, custos, canais, plataforma, políticas oficiais, capacidade humana ou autorizações confirmadas. Qualquer piloto e suas métricas permanecem propostas.

## Matriz de prontidão — todos os gates pendentes

Os responsáveis abaixo são **papéis propostos**, não pessoas/equipe designadas. “Confirmação atual” significa desconhecida, pendente ou não aprovada; nada nesta tabela é aprovação implícita da demonstração.

| Requisito | Confirmação atual | Papel proposto | Evidência pendente | Gate para avançar |
|---|---|---|---|---|
| Gargalo, população elegível e amostra | Desconhecidos | Operações de suporte e dados | Baseline por motivo; critérios de inclusão/exclusão; amostra autorizada e representativa | Aprovar população, método, período e limites da amostra |
| Plataforma, canais, recursos, limites e segurança | Desconhecidos | Tecnologia, produto/canal e segurança | Inventário e avaliação de capacidades, permissões, disponibilidade, limites e falhas | Aprovar plataforma/canal e controles; confirmar alternativa humana |
| Políticas e conteúdo | Fonte oficial, público permitido, vigência e revisões não confirmados | Responsável por política e operações | Fonte oficial por tema, proprietário, aprovação, revisão, revogação e retirada | Aprovar conteúdo atual e processo verificável de atualização/revogação |
| Baseline e definições | Não existem dados confirmados | Operações e dados | Métricas, denominadores, período e grupos comparáveis | Pactuar definições e coletar baseline somente com autorização |
| Atendimento humano | Capacidade, disponibilidade e canal desconhecidos | Gestão de suporte | Canal real validado, capacidade por período, falhas e procedimento de escalonamento | Confirmar capacidade para o volume e alternativa em indisponibilidade |
| Orçamento e exposição financeira | Teto e custos desconhecidos | Finanças e liderança | TCO, custos de integração/operação, teto e limite de parada | Aprovar orçamento e limites numéricos antes de qualquer exposição |
| Privacidade, jurídico e segurança | Finalidade e controles não aprovados | Privacidade/jurídico e segurança | Finalidade, base aplicável, minimização, acesso, retenção, descarte e avaliação de riscos | Aprovações formais antes de coletar ou tratar dados reais |
| Autorização e escopo | Não aprovados | Liderança e responsável empresarial designado | Escopo, população, critério de sucesso/parada, runbook e responsáveis nomeados | Aprovação explícita, por escrito, do piloto e de cada gate anterior |

## Sequência possível, somente após gates

1. **Preflight:** designar responsáveis; confirmar plataforma, canal, conteúdo, hipótese, finalidade e coleta autorizada. **STOP** se faltar confirmação ou aprovação.
2. **Baseline:** coletar apenas o mínimo autorizado, com acesso e retenção definidos. Não publicar histórico ou dados reais no Git.
3. **Curadoria:** identificar temas e casos elegíveis; validar respostas com responsáveis por políticas e revisão humana.
4. **Avaliação offline:** testar casos, conteúdo revogado/expirado, ambiguidades, exceções e transferência. O canal humano precisa ser real e validado; simulação não atende a esse requisito.
5. **Shadow (opcional):** somente se viável e autorizado, sem exibir respostas automatizadas a clientes; comparar decisões e encaminhamentos com revisão humana.
6. **Piloto limitado:** somente com gates aprovados, população e exposição delimitadas, capacidade humana confirmada, orçamento e critérios de parada definidos.
7. **Revisão:** decidir parar, ajustar ou ampliar com evidências comparáveis. Ampliação não é automática nem equivale a rollout.

Nenhuma dessas fases foi executada ou autorizada por este documento.

## Métricas empresariais propostas

Definir população, critérios, unidades, denominadores e grupos comparáveis **antes da coleta autorizada de baseline**. Pactuar metas após o baseline e antes do piloto:

- **Tempo até a primeira resposta útil:** intervalo entre a abertura da solicitação e a primeira orientação substantiva; apresentar mediana e distribuição, separando saudação ou confirmação automática.
- **Resolução:** casos que atendem a critério pactuado dentro de horizonte acordado / casos elegíveis. Não contar resposta exibida, clique ou encerramento automático.
- **Recontato:** casos com novo contato pelo mesmo motivo na janela pactuada / casos elegíveis acompanháveis; registrar motivo e limitações de vinculação.
- **Satisfação:** resultados e taxa de resposta, com n e composição da amostra; não extrapolar respostas enviesadas.
- **TCO por caso resolvido:** custos do período / casos resolvidos conforme definição. Incluir implantação amortizada, licenças, infraestrutura, manutenção, conteúdo, supervisão, operação humana, revisão, retrabalho, monitoramento, segurança/conformidade e período.
- **Transferência:** separar solicitações de transferência, transferências confirmadas e falhas, cada uma com denominador explícito.
- **Retrabalho e abandono:** definir operacionalmente e medir separadamente. Abandono não é sucesso nem deflexão.

Comparar períodos e grupos compatíveis e registrar mix, sazonalidade e mudanças operacionais. **Limites numéricos: a definir após baseline e aprovação da liderança.** Não há KPIs, metas, economia ou orçamento aprovados.

## Parada, incidente e rollback

Antes de qualquer piloto, aprovar limites e responsáveis. Suspender a automação afetada diante de erro grave de política, exposição de dado pessoal, falsa confirmação de ação ou encaminhamento para humano sem capacidade. Custo acima do teto, capacidade insuficiente e deterioração de qualidade também devem acionar os limites de parada predefinidos.

Oferecer somente canal humano real, validado e disponível; simulação não é canal. Se a transferência falhar, informar honestamente a indisponibilidade e a alternativa confirmada — não afirmar que um chamado foi criado. Registrar incidente, escopo, impacto, resposta e autorização; retomar somente após investigação e aprovação do responsável designado.

Rollback deve preservar o registro corrente de revogações e bloqueios. Não restaurar snapshot histórico nem usar `git reset` como rollback, pois isso pode reativar conteúdo revogado ([ciclo de políticas](ciclo-de-politicas.md)). Sem gates aprovados, o estado permanece **NO-GO**.

## Referências locais

- [Enunciado acadêmico](../INSTRUCTIONS.md) — contexto e escopo do caso.
- [Decisão técnica](decisao-tecnica.md) — premissas, comparação e limites.
- [Arquitetura da demonstração](arquitetura.md) e [resultado T5](avaliacao-demo.json) — escopo sintético e métricas funcionais.
