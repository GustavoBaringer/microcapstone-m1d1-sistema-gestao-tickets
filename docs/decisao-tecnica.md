# Decisão técnica: evolução do atendimento ao cliente

## 1. Resumo executivo, contexto e delimitação

**Decisão.** Adotar primeiro autosserviço baseado em FAQ e fluxos determinísticos, com encaminhamento humano simples, visível e disponível; instrumentar a operação para medir resolução e custo. Não introduzir inicialmente classificador de machine learning (ML), modelo de linguagem (LLM), agentes autônomos ou fine-tuning. Considerar uma LLM controlada, fundamentada em conteúdo autorizado (RAG), somente se dados do piloto demonstrarem que regras e fluxos deixam uma parcela relevante de solicitações sem resolução ou com experiência inadequada, e se governança, segurança e economia forem aprovadas.

É uma decisão por etapas, não rejeição definitiva de IA. Variação linguística pode justificar interpretação semântica futura, mas não comprova que geração livre seja a melhor primeira compra. Fluxos podem resolver parte da demanda sem IA; atendimento humano continua disponível para exceções e preferência do cliente.

O caso descreve e-commerce de médio porte, **25 mil solicitações mensais**, atendimento humano, tempo médio de resposta de **9 horas**, custo qualitativamente alto e satisfação em queda. As 9 horas não são tempo de trabalho nem de resolução e não permitem inferir capacidade, demanda automatizável, economia ou retorno. Também não há dados confirmados de distribuição por assunto, custo por contato, sistemas, conteúdo, orçamento ou desempenho por canal.

Objetivo: responder mais cedo e reduzir esforço evitável sem comprometer qualidade. O escopo é informativo; não inclui decisões financeiras ou ações autônomas. Status individual exige consulta autenticada a dados transacionais, fora do MVP. Explicar política de reembolso não significa autorizar o pagamento.

<!-- PAGEBREAK -->

## 2. Hipóteses e comparação

Comparação qualitativa, não cotação nem promessa: esforço depende de integração, conteúdo, volume, fornecedor e operação. Preferir plataforma existente **se** atender aos requisitos; existência e capacidades não estão confirmadas.

| Critério | Regras / FAQ e fluxos | ML / classificador | LLM controlada (RAG) | Híbrido incremental |
|---|---|---|---|---|
| Custo de implantação | Baixo a médio; varia com canais e integração | Médio; inclui dados rotulados e validação | Médio a alto, conforme integração, controles e fornecedor | Cresce por etapas; baixo no início, maior se adicionar componentes |
| Custo operacional | Em geral previsível; conteúdo e suporte continuam tendo custo | Inferência e manutenção do modelo; depende de volume e operação | Depende de tokens, modelo, recuperação, monitoramento e contrato; não é intrinsecamente alto | Depende do mix e do roteamento; pode limitar usos mais caros |
| Tempo de implementação | Potencialmente menor para FAQ/fluxos isolados; integração pode alongar | Médio; depende de dados e ciclo de avaliação | Variável; controles e conexão a fontes podem alongar | Incremental, condicionado à disponibilidade e integração |
| Qualidade esperada | Boa em perguntas cobertas e conteúdo claro; fraca fora do fluxo | Boa para classificar classes conhecidas; não responde por si | Pode lidar melhor com variações linguísticas; não garante correção factual | Potencialmente adequada por tipo de caso; depende da composição |
| Risco de erro | Resposta rígida, desatualizada ou fluxo inadequado | Roteamento incorreto, viés de dados, baixa confiança | Alucinação, instrução indevida ou resposta inconsistente | Riscos combinados; controles e limites precisam ser explícitos |
| Manutenção | Revisão de conteúdo e fluxos; cresce com exceções | Rotulagem, avaliação e atualização do classificador | Curadoria de fontes, avaliação, monitoramento e gestão do modelo | Maior coordenação entre componentes; escopo incremental reduz carga inicial |
| Escalabilidade | Alta em casos cobertos; exceções ainda chegam a pessoas | Alta para triagem de volume conhecido | Alta em linguagem, sujeita a custo, limites e controles | Pode escalar seletivamente; depende de desenho e operação |
| Governança | Mais direta: respostas aprovadas e trilhas de fluxo | Intermediária; exige acompanhamento de erros e versões | Exigente: fontes, acesso, rastreabilidade, segurança e revisão | Mais pontos de controle, mas implantação gradual facilita gates |

**Regras.** FAQ, busca, menus e fluxos são válidos sem IA para respostas estáveis e aprovadas. Fora da cobertura, oferecer saída humana em vez de forçar resposta.

**ML/classificador.** Identifica intenção para encaminhar (por exemplo, entrega, troca, reembolso); **roteia, não resolve**. Requer dados representativos, rótulos e avaliação: volume de solicitações não comprova que existam dados adequados.

**LLM.** Pode interpretar paráfrases e redigir respostas. RAG pode recuperar FAQ/políticas autorizadas e limitar fontes, mas não elimina alucinações nem substitui avaliação. Custo depende de modelo, volume, arquitetura, contrato e controles; não é intrinsecamente alto, e qualidade superior não é garantida.

**Híbrido incremental.** Não exige três tecnologias juntas: começar com regras, adicionar classificação se houver necessidade de roteamento e avaliar LLM após evidência. Isso segue a lógica do PDF sem presumir que todas as camadas devam existir desde o início.

<!-- PAGEBREAK -->

## 3. Recomendação imediata e evolução condicionada

No curto prazo, publicar respostas aprovadas e fluxos curtos para temas tratáveis sem dados pessoais ou decisões. O caso aponta localização de pedido, troca, prazo de entrega e reembolso entre as dúvidas mais frequentes, mas não quantifica sua participação, esforço ou parcela automatizável. Fluxos podem orientar sobre políticas; consulta individual de status fica fora do MVP.

Explicar limites, permitir reformulação e manter opção humana fácil; clique em artigo não é resolução. Pedido individual deve ser encaminhado, pois status em tempo real requer integração autenticada fora do MVP. Informação sobre reembolso não aprova pagamento nem altera transação.

Preferir plataforma existente **se** suportar fluxos, transferência, permissões e métricas; não se presume sua existência nem se recomenda compra sem verificar custo e restrições. Histórico, minimizado/anonimizado e revisado, serve para descobrir intenções e criar testes, não como verdade de política atual nem para aprendizado automático. Usar conteúdo vigente e aprovado.

Avaliar LLM controlada com base autorizada apenas se piloto e avaliação offline representativa mostrarem necessidade semântica. Restringir escopo, fontes e permissões; registrar versão/fontes e encaminhar lacunas. Sem conteúdo atualizado, responsável, segurança e caminho humano, não avançar. Não usar agentes autônomos ou fine-tuning inicial; não há necessidade demonstrada, e fine-tuning não mantém políticas atualizadas.

<!-- PAGEBREAK -->

## 4. Viabilidade econômica e mensuração

A viabilidade distingue **economia realizada** de **capacidade liberada**. Minutos liberados só são economia se reduzirem gastos comprovados; não se presume redução de quadro. As 9 horas indicam espera, não esforço ou tempo de resolução.

Propor cálculo com valores observados no piloto, sem preencher incógnitas:

- **Custo total do período (TCO)** = custo de implantação amortizado no período + licenças/uso + integração e infraestrutura + manutenção técnica + revisão e publicação de conteúdo + operação humana e escalonamentos + monitoramento, segurança e conformidade.
- **Custo total por resolução** = TCO do período ÷ número de solicitações resolvidas no período, contando resolução confirmada segundo definição acordada.
- **Economia financeira líquida observada** = gastos evitados comprovados − custos incrementais de automação no mesmo horizonte.
- **Capacidade liberada estimada (horas)** = [(contatos humanos efetivamente evitados × minutos médios de trabalho por contato comparável) − minutos humanos adicionais de revisão e retrabalho] ÷ 60. Estimar contatos evitados por comparação controlada ou comparável, nunca por cliques ou abandono; evitar dupla contagem. É capacidade estimada, não caixa economizado.

Comparar períodos/segmentos equivalentes e registrar premissas. Incluir revisão de conteúdo, escalonamentos e retrabalho. Reportar ROI apenas quando custos, horizonte e benefício financeiro forem verificáveis; até então, separar custo de capacidade, sem percentuais projetados.

Métricas propostas:

1. **Resolução confirmada sem recontato:** proporção de solicitações com confirmação de solução e nenhum novo contato sobre o mesmo motivo dentro de uma janela definida. A janela é uma proposta operacional a pactuar e validar; ainda não há baseline. Cliques, resposta enviada e encerramento automático não são confirmação.
2. **Tempo até primeira resposta útil:** mediana e distribuição do intervalo entre entrada e primeira resposta que atende à necessidade, separados de saudação automática. Reportar também o tempo de primeira resposta geral para não esconder espera por trás de automação.
3. **Custo total por resolução:** conforme fórmula, separando canal, tipo de demanda e parcela automatizada/humana quando os dados permitirem.
4. **Satisfação:** comparar respostas de pesquisa em grupos e períodos comparáveis, mostrando taxa de resposta e composição; amostras pequenas ou enviesadas não representam toda a clientela. Interpretar em conjunto com reclamações e recontatos.
5. **Continuidade humana:** taxa de encaminhamento, sucesso da transferência, abandono antes de atendimento, tempo até agente e retrabalho após transferência. Uma taxa maior pode ser adequada se evitar resposta errada; não é fracasso isoladamente.

<!-- PAGEBREAK -->

## 5. Mapa inicial de riscos e controles

Impactos potenciais qualitativos, não incidentes observados. Responsáveis são papéis propostos.

| Risco / impacto potencial | Controle proposto | Responsável proposto |
|---|---|---|
| Conteúdo desatualizado: informação incorreta sobre prazo, troca ou reembolso; impacto alto na confiança e possível custo operacional | Fonte oficial única por tema, proprietário, data de revisão, aprovação antes de publicar e retirada rápida; interromper resposta automatizada se conteúdo vencer ou divergir | Operações de suporte e responsável pela política |
| Falsa resolução: usuário acredita que o caso foi tratado, volta a contatar ou sofre atraso; impacto alto | Não inferir resolução por clique/encerramento; confirmação explícita e medição de recontato; amostrar conversas e manter encaminhamento | Gestão de suporte |
| Barreira ao atendimento humano: repetição de menus ou transferência que falha; impacto alto para casos urgentes ou frustrantes | Opção humana visível, rota alternativa em falha, transferência com contexto e monitoramento de abandono e espera | Operações e produto/canal |
| Privacidade e LGPD: exposição ou retenção excessiva de dados pessoais; impacto alto | Minimizar dados, definir finalidade/acesso/retenção, anonimizar histórico para análise quando possível e envolver privacidade/jurídico na avaliação; não enviar dados a serviços sem aprovação | Privacidade/jurídico e segurança |
| Segurança: abuso de entrada, instruções maliciosas ou acesso indevido a dados; impacto alto, sobretudo com integração ou LLM | Separar conteúdo não confiável de instruções, restringir permissões, autenticar consulta transacional, testar abuso e registrar incidentes; não permitir ações financeiras automatizadas | Segurança e tecnologia |
| Dependência de fornecedor e variação de custo; impacto médio a alto conforme contrato e volume | Verificar portabilidade, exportação, limites, preços, condições de uso e plano de saída; acompanhar consumo e manter fallback humano | Compras/gestão de fornecedor e tecnologia |
| Evolução futura para LLM: resposta plausível mas inventada ou fora da política; impacto alto | RAG com fontes autorizadas não é garantia; exigir avaliação representativa, respostas abstidas, limites de escopo, auditoria, monitoramento e gate de aprovação antes de exposição | Operações, segurança e responsável por IA/dados, se designado |
| Classificação incorreta, caso venha a ser adotada: encaminhamento inadequado e atraso; impacto médio a alto | Medir matriz de erros por categoria, limiar de abstenção, fallback humano e reavaliação diante de mudança de demanda | Operações e dados/tecnologia |

Priorizar reversibilidade: desativar fluxo problemático sem interromper canal humano. Registrar o necessário para auditoria, minimizando dados. Em futura LLM, conteúdo recuperado é entrada não confiável e não autoriza divulgação ou ações. Definir quem aprova, monitora e suspende automação.

<!-- PAGEBREAK -->

## 6. Piloto, gates, limitações e conclusão

**Antes do piloto:** levantar baseline representativo; categorizar manualmente motivos, incluindo “outros/ambíguos”, e revisar amostra autorizada. Identificar casos seguros para resposta estática, dependentes de dados individuais e de encaminhamento. Definir tempos, recontatos, custos, satisfação e transferência; não extrapolar amostra limitada.

**Execução:** lançar escopo reversível com atendimento humano. Comparar tipos de demanda e grupos/períodos comparáveis quando viável; isso não garante causalidade, pois sazonalidade, mix e mudanças operacionais afetam resultados. Avaliar por motivo e revisar respostas, recontatos e reclamações.

**Gates de decisão:**

- **Avançar ou ampliar** quando as metas pactuadas após baseline forem atingidas por tipo de demanda, a confirmação de resolução e a satisfação não mostrarem deterioração relevante, o caminho humano funcionar e o TCO observado sustentar o objetivo aprovado. Avaliar LLM somente diante de falhas recorrentes atribuíveis à interpretação semântica, após descartar lacunas de conteúdo ou política; LLM não corrige ausência de integração transacional. Exigir também aprovação de conteúdo, privacidade e segurança.
- **Ajustar e repetir** quando os resultados forem mistos ou inconclusivos, houver problemas corrigíveis de redação, cobertura, taxonomia ou transferência, ou a amostra não permitir comparação confiável. Corrigir e medir novamente; não interpretar ausência de evidência como sucesso.
- **Parar ou reverter** se houver divulgação indevida, orientação materialmente errada, falha de acesso humano, agravamento persistente de recontato/insatisfação, ou custo/risco acima do limite que a liderança definir. Registrar evento, suspender o fluxo afetado, preservar atendimento e investigar antes de reativar.

Não há limiares apurados. Pactuar metas, janela de recontato, período, tolerância a erro e satisfação após conhecer baseline; não escolher metas para justificar tecnologia. Prazo dependeria de acesso, responsáveis, aprovações e integração, então não é fixado.

Não se conhece composição da demanda, esforço, custo unitário, perfil de satisfação, estado das políticas, plataforma nem requisitos técnicos. A decisão define ordem e controles, não confirma ROI, arquitetura ou fornecedor. Regras exigem manutenção; LLM pode errar; classificador pode encaminhar mal e não resolve. Integração transacional requer avaliação separada.

**Conclusão.** Começar simples é a decisão proporcional à evidência: FAQ e fluxos por regras, conteúdo autorizado, saída humana acessível e mensuração rigorosa. Se os dados demonstrarem limites reais de compreensão linguística e houver condições de governança e custo, avançar de forma controlada para LLM com RAG; adicionar ML somente se o roteamento justificar seu custo de dados e operação. A recomendação híbrida do material do caso é compatível com esse percurso incremental, mas sua adoção deve ser consequência de evidência, não premissa.

**Referências locais**

- `INSTRUCTIONS.md`, “Micro-Capstone — Avaliação de Caso de Uso de IA para uma Empresa Real”: contexto, escopo e critérios de aceitação.
- `Projeto Prático - M1D1.pdf`, pp. 1–2: contexto, natureza do problema e variação linguística; pp. 3–5: alternativas e matriz do material; pp. 6–9: critérios, recomendação híbrida e riscos.

O PDF propõe regras, classificação e LLM controlada em arquitetura híbrida e identifica riscos de geração e governança. Esta decisão preserva a lógica de combinar técnicas conforme a natureza do caso, mas começa apenas com regras e atendimento humano porque não há distribuição quantitativa por categoria, avaliação de desempenho ou viabilidade demonstrada que justifique ativar as demais camadas agora.
