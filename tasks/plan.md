# Plano de trabalho

## Estado e escopo

O estado atual inclui T2 publicada, T3 validada independentemente (12/12 critérios; 3/3 mutantes mortos; [relatório](../.specs/features/t3-fallback/validation.md)), T4 validada independentemente (23/23 critérios; 6/6 mutantes mortos; [relatório](../.specs/features/t4-politicas/validation.md)) e T5 validada independentemente em 11/11 critérios ([relatório](../.specs/features/t5-avaliacao/validation.md)). A validação de T2 passou 9/9 critérios e matou 5/5 mutantes ([relatório](../.specs/features/t2-primeiro-fluxo/validation.md)). A recomendação empresarial de curto prazo é FAQ e fluxos por regras, caminho humano fácil e mensuração, usando capacidades existentes somente se adequadas. A demonstração acadêmica é local, determinística e sintética. Evidência funcional não demonstra resultado empresarial.

O checklist canônico e o estado de cada tarefa estão em [`todo.md`](todo.md). As tarefas pendentes descritas abaixo são futuras; descrevê-las aqui não significa execução. Não há estimativas de custo ou esforço enquanto faltam dados.

## Sequência proposta

1. **T1 — Formato e stack (concluída):** formato Web simples e stack React + TypeScript, Vite e Tailwind aprovados; políticas sintéticas em JSON, sem backend, banco ou LLM no MVP.
2. **T2 — Primeiro fluxo (implementado e validado independentemente):** uma rota guiada determinística com conteúdo sintético versionado.
3. **T3 — Humano e entradas inválidas (implementada e validada independentemente):** roteamento de domínio e estado humano simulado sem integração real.
4. **T4 — Temas e versionamento (implementada e validada independentemente):** catálogo local para três temas, resolução por ativação explícita, bloqueios e ciclo/rollback documentados. Validação PASS em 23/23 critérios e 6/6 mutantes ([relatório](../.specs/features/t4-politicas/validation.md)).
5. **T5 — Avaliação (implementada e validada independentemente):** CLI headless em `web/scripts/evaluate.mjs`, fixture de 14 casos e relatório de exemplo em [`docs/avaliacao-demo.json`](../docs/avaliacao-demo.json). PASS em 11/11 critérios; o resultado mede comportamento sintético, não desempenho empresarial.
6. **T6 — Reprodutibilidade:** documentar e verificar como reproduzir a demonstração e seus resultados.
7. **T7 — Desenho de piloto real:** levantar gargalo, baseline, canais, plataforma, políticas, autorização de dados, custos e responsáveis antes de propor piloto. Pode ocorrer em paralelo à demo; não é requisito para concluí-la.
8. **T8 — Avaliação opcional de LLM:** somente após T5 e evidência que justifique comparação. Se usar dados reais, depende também de T7 e das autorizações necessárias. Não implica adotar LLM.

## Gates e riscos

- Após **T3**, conferir que toda rota não resolvida chega a fallback e que o aviso da simulação não sugere criação de chamado.
- Após **T6**, confirmar que a demo é reproduzível e que resultados estão rotulados como funcionais/sintéticos, sem alegações de ROI ou prontidão empresarial.
- **T7** só avança para piloto com baseline, definições de métricas, autorização, canal e responsáveis confirmados.
- **T8** exige benchmark comum contra regras e revisão humana, controles de segurança, limites acordados de custo/latência, fallback e desligamento testado. Testes sintéticos não liberam dados reais.

Riscos iniciais: informações ou políticas desatualizadas; fallback inacessível; métricas que confundam resposta com resolução; exposição de dados; e extrapolação da demo para desempenho empresarial. A mitigação depende de revisão, versionamento, validação de rota, minimização de dados e gates acima.

## Artefatos futuros

A implementação da demonstração T2–T5 está em `web/`: UI em `web/src/App.tsx`, catálogo e registro em `web/src/data/`, resolver em `web/src/lib/` e avaliador local em `web/scripts/`. A documentação do catálogo e do rollback está em `docs/ciclo-de-politicas.md`. T3/T4 passaram validação independente e foram publicadas em `main` pela T11. T5 passou validação independente e aguarda autorização/publicação separada. T6–T8 permanecem futuras; T6 é a próxima tarefa planejada. A plataforma empresarial continua desconhecida, sem integração ou infraestrutura aprovada.
