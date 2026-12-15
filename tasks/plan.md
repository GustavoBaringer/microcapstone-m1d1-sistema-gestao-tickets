# Plano de trabalho

## Estado e escopo

O estado atual inclui T2 publicada, T3 validada independentemente (12/12 critérios; 3/3 mutantes mortos; [relatório](../.specs/features/t3-fallback/validation.md)), T4 validada independentemente (23/23 critérios; 6/6 mutantes mortos; [relatório](../.specs/features/t4-politicas/validation.md)) e T5 validada independentemente em 11/11 critérios ([relatório](../.specs/features/t5-avaliacao/validation.md)). O fresh verifier final passou em 8/8 critérios para T6–T8 ([relatório](../.specs/features/conclusao-capstone/validation.md)). T7 é plano acadêmico com NO-GO real; T8 decide não adotar LLM agora. A publicação final T12 permanece pendente de push e confirmação do SHA remoto. A demonstração acadêmica é local, determinística e sintética; não demonstra resultado empresarial.

O checklist canônico e o estado de cada tarefa estão em [`todo.md`](todo.md). As tarefas pendentes descritas abaixo são futuras; descrevê-las aqui não significa execução. Não há estimativas de custo ou esforço enquanto faltam dados.

## Sequência proposta

1. **T1 — Formato e stack (concluída):** formato Web simples e stack React + TypeScript, Vite e Tailwind aprovados; políticas sintéticas em JSON, sem backend, banco ou LLM no MVP.
2. **T2 — Primeiro fluxo (implementado e validado independentemente):** uma rota guiada determinística com conteúdo sintético versionado.
3. **T3 — Humano e entradas inválidas (implementada e validada independentemente):** roteamento de domínio e estado humano simulado sem integração real.
4. **T4 — Temas e versionamento (implementada e validada independentemente):** catálogo local para três temas, resolução por ativação explícita, bloqueios e ciclo/rollback documentados. Validação PASS em 23/23 critérios e 6/6 mutantes ([relatório](../.specs/features/t4-politicas/validation.md)).
5. **T5 — Avaliação (implementada e validada independentemente):** CLI headless em `web/scripts/evaluate.mjs`, fixture de 14 casos e relatório de exemplo em [`docs/avaliacao-demo.json`](../docs/avaliacao-demo.json). PASS em 11/11 critérios; o resultado mede comportamento sintético, não desempenho empresarial.
6. **T6 — Reprodutibilidade (verificada independentemente):** [`docs/reproducao.md`](../docs/reproducao.md) separa núcleo sem dependências, interface/browser opcional e PDF em cópia descartável. CLI, testes nativos, UI/browser e PDF passaram na cópia isolada; detalhes e limites no [relatório final](../.specs/features/conclusao-capstone/validation.md).
7. **T7 — Plano acadêmico entregue; piloto real NO-GO:** [`docs/plano-piloto.md`](../docs/plano-piloto.md) explicita lacunas, métricas propostas, gates e condições de parada. Não houve levantamento, coleta, integração ou execução empresarial, nem orçamento ou autorização aprovados.
8. **T8 — Decisão LLM entregue:** [`docs/decisao-llm.md`](../docs/decisao-llm.md) registra não adotar nem implementar LLM agora. Nenhum benchmark de LLM foi executado.
9. **T12 — Publicação final autorizada, pendente de execução:** fresh verifier PASS e gate de estado aprovado; publicar os commits locais T5–T8 por push normal e confirmar SHA remoto antes de marcar concluída. T9–T11 são publicações anteriores.

## Gates e riscos

- Após **T3**, conferir que toda rota não resolvida chega a fallback e que o aviso da simulação não sugere criação de chamado.
- Após **T6**, confirmar que a demo é reproduzível e que resultados estão rotulados como funcionais/sintéticos, sem alegações de ROI ou prontidão empresarial.
- **T7** permanece NO-GO para execução real até baseline, métricas, autorização, canal, orçamento e responsáveis serem confirmados.
- **T8** não avança para LLM sem evidência e benchmark comum contra regras, revisão humana e controles de segurança. Nenhum benchmark foi executado.
- **T12** tem QA e autorização aprovados; permanece pendente até push normal confirmado e SHA remoto igual ao local.

Riscos iniciais: informações ou políticas desatualizadas; fallback inacessível; métricas que confundam resposta com resolução; exposição de dados; e extrapolação da demo para desempenho empresarial. A mitigação depende de revisão, versionamento, validação de rota, minimização de dados e gates acima.

## Artefatos futuros

A implementação da demonstração T2–T5 está em `web/`: UI em `web/src/App.tsx`, catálogo e registro em `web/src/data/`, resolver em `web/src/lib/` e avaliador local em `web/scripts/`. T6–T8 passaram validação independente final; T3/T4 foram publicadas em `main` pela T11. Os commits T5–T8 aguardam push normal autorizado pela T12. A plataforma empresarial continua desconhecida, sem integração ou infraestrutura aprovada.
