# Micro-capstone: suporte ao cliente

## Escopo acadêmico

O capstone demonstra fluxos determinísticos e avaliação headless para três temas sintéticos: troca, entrega e reembolso. A stack da demonstração é React, TypeScript, Vite, Tailwind e JSON local; não há backend, banco ou integração empresarial. O enunciado cita cerca de 25 mil solicitações mensais e resposta média de 9 horas, mas não fornece dados operacionais, baseline, custos, políticas empresariais ou autorizações. Esses números não são dados da avaliação.

## Documentos

- [Decisão técnica em Markdown](docs/decisao-tecnica.md) — documento decisório.
- [Decisão técnica em PDF](docs/decisao-tecnica.pdf) — versão de seis páginas do documento decisório.
- [Arquitetura proposta](docs/arquitetura.md) — limites, fluxo lógico, dados, governança e evolução.
- [Ciclo e rollback de políticas](docs/ciclo-de-politicas.md).
- [Demonstração e setup Web T2–T5](web/README.md).
- [Guia de reprodução T6](docs/reproducao.md) — núcleo, UI/browser e PDF opcional.
- [Saída funcional T5](docs/avaliacao-demo.json) — relatório JSON sintético da CLI.
- [Validação independente T5](.specs/features/t5-avaliacao/validation.md) — 11/11 critérios e evidências de discriminação.
- [Plano acadêmico T7](docs/plano-piloto.md) — piloto real NO-GO; gates e lacunas empresariais.
- [Decisão T8 sobre LLM](docs/decisao-llm.md) — não adotar nem implementar LLM nesta entrega.
- [Validação independente final T6–T8](.specs/features/conclusao-capstone/validation.md) — PASS, 8/8 critérios e evidências de reprodução.
- [Especificação de conclusão](.specs/features/conclusao-capstone/spec.md).
- [Plano](tasks/plan.md) e [checklist](tasks/todo.md) — tarefas e estado de publicação.
- [Especificação T3 — fallback simulado](.specs/features/t3-fallback/spec.md).
- [Relatório de validação independente T3](.specs/features/t3-fallback/validation.md).
- [Especificação T4 — catálogo de políticas](.specs/features/t4-politicas/spec.md).
- [Relatório de validação independente T4](.specs/features/t4-politicas/validation.md).
- [Instruções do trabalho](INSTRUCTIONS.md).
- [Relatório de validação independente T2](.specs/features/t2-primeiro-fluxo/validation.md).

## Estado

**Entregáveis acadêmicos T1–T8 concluídos; produto empresarial não implementado.** A validação independente final passou em 8/8 critérios. Na cópia isolada, CLI e 26 testes nativos passaram; resultados T5: 14/14 rotas, 10/10 fallbacks e 4/4 elegibilidades sobre 14 casos sintéticos curados. `npm ci`, `npm run verify`, testes browser e check do PDF de seis páginas A4 também passaram; o relatório registra que o download do headless shell excedeu o timeout, mas o Chromium principal compatível executou os testes browser. T7 é plano acadêmico; piloto real permanece NO-GO, sem coleta, integração, orçamento ou autorização empresarial. T8 decide não adotar LLM agora; nenhum benchmark de LLM foi executado. T12, publicação final autorizada, aguarda push normal e confirmação do SHA remoto. Nenhum resultado demonstra ROI, CSAT, redução de solicitações ou prontidão para produção.

## Reprodução rápida

Requer Node.js 24. O núcleo T5 usa apenas módulos nativos e não precisa instalar pacotes:

```sh
git clone "https://github.com/GustavoBaringer/microcapstone-m1d1-sistema-gestao-tickets.git"
cd microcapstone-m1d1-sistema-gestao-tickets/web
node scripts/evaluate.mjs
node --test src/lib/resolve-route.test.mjs scripts/evaluate.test.mjs
```

A fixture tem 14 casos sintéticos curados, relógio fixo e oráculo limitado. Resultado atual: rotas 14/14, fallbacks 10/10 e orientações elegíveis 4/4; são razões 1/1 sobre esses casos, não uma amostra de solicitações reais. Denominador zero é `null`; CLI retorna 0 para PASS, 1 para divergência e 2 para configuração inválida. Eventos são registros do benchmark, não telemetria de clientes. Para interface/browser, execute os passos opcionais de `docs/reproducao.md`, que incluem `npm ci` e Chromium correspondente ao `playwright-core` bloqueado.

Antes de redistribuir materiais didáticos de origem, revisar autorização e direitos aplicáveis; nenhuma licença é presumida.

## Regenerar documentos

Requer Linux/WSL, fontes DejaVu em `/usr/share/fonts/truetype/dejavu` e `uv` ou ambiente Python com `reportlab` e `pymupdf`. Para regenerar e conferir paginação e texto do documento decisório:

```sh
uv run --no-project --with reportlab --with pymupdf python tools/render_decision.py --check
```

Este comando gera/verifica o documento, não executa o produto. A verificação deve passar antes da entrega; isso não afirma que já passou.
