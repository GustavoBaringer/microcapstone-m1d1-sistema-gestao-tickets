Entregável acadêmico concluído; nenhuma execução empresarial, integração ou contratação está autorizada por este documento.

# Decisão sobre LLM nesta entrega

## Decisão

**Não adotar nem implementar LLM nesta entrega.** A análise acadêmica está concluída; isso não demonstra superioridade das regras, nem autoriza experimento empresarial. A demonstração existente é guiada e determinística. Não há necessidade semântica comprovada por amostra representativa que justifique mudar seu escopo.

## Evidências e limites

- **Fatos do enunciado:** 25 mil solicitações mensais, resposta média de 9 horas e satisfação em queda qualitativa. Esses dados não descrevem a distribuição por tema, o esforço de atendimento ou a parcela elegível; 9 horas não são TMA nem tempo de resolução.
- **Demonstração acadêmica:** T5 valida 14 casos sintéticos curados: 14/14 rotas, 10/10 fallbacks e 4/4 orientações elegíveis ([resultado](avaliacao-demo.json)). Esses casos testam regras e elegibilidade, não compreensão de linguagem natural e não são representativos de solicitações reais.
- **Pendências empresariais:** amostra autorizada, baseline, políticas vigentes, orçamento, benefícios, plataforma, segurança, privacidade, capacidade humana e critérios de exposição continuam desconhecidos ou não aprovados.

**Nenhum benchmark com LLM, medição de tokens, latência de modelo ou custo real de inferência foi realizado.** Portanto, não há comparação experimental que sustente afirmar que LLM é melhor ou pior, nem estimativa de benefício ou custo real.

Não foram implementados provedor ou conta cloud, billing, SDK, RAG, banco vetorial ou fine-tuning. LLM não integra a demonstração.

## Condições para reabrir a decisão

Reavaliar somente se evidências autorizadas e representativas mostrarem solicitações relevantes que regras determinísticas não cobrem por ambiguidade ou variação linguística. Separar lacuna semântica de ausência de política ou dados: LLM não pode inventar uma fonte normativa que não existe. Volume de tickets, por si só, não garante qualidade dos dados nem dos rótulos.

Antes de qualquer comparação, exigir:

1. baseline e conteúdo/políticas aprovados, com amostra autorizada;
2. hipótese de benefício, orçamento, privacidade, segurança e capacidade de revisão humana aprovados;
3. benchmark comum e equivalente entre regras e eventual LLM, com revisão humana, casos representativos e critérios definidos;
4. avaliação de aderência às fontes, utilidade, abstenção e falhas críticas: prompt injection, ACL/acesso, PII, conteúdo revogado e falsa alegação de execução;
5. limites de volume, custo e latência definidos e aprovados, mais fallback e desligamento verificáveis antes de qualquer exposição.

Uma comparação futura não autoriza automaticamente implantação. Assistência a atendentes pode limitar exposição, mas não substitui governança. Eventual RAG deve usar somente documentos atuais e autorizados; ACL deve ser aplicada fora do modelo. Histórico só pode ser usado em análise/testes com autorização e controles de privacidade, não como verdade normativa nem para aprendizado automático. Referenciar um documento não garante resposta factual.

## Referências locais

- [Decisão técnica](decisao-tecnica.md) — comparação de alternativas e critérios de evolução.
- [Arquitetura](arquitetura.md) — limites da demonstração e condições conceituais para evolução opcional.
- [Resultado da avaliação T5](avaliacao-demo.json) — casos sintéticos e métricas funcionais.
