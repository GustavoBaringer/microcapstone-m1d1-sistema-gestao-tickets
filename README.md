# Micro-capstone: suporte ao cliente

## Objetivo

Avaliar alternativas para o suporte de uma empresa de e-commerce de médio porte. O caso informa cerca de 25 mil tickets por mês, tempo de resposta de 9 horas, custo alto e satisfação em queda. Esses dados não identificam gargalo, TMA, tempo de resolução, orçamento, plataforma, políticas ou dados rotulados.

## Direção recomendada

No curto prazo, avaliar FAQ revisada e fluxos guiados por regras, com caminho humano fácil e mensuração, aproveitando plataforma existente apenas se adequada. Não recomendar ML ou LLM inicialmente. Uma futura avaliação de LLM exigiria evidência, benchmark e gates de segurança.

## Documentos

- [Decisão técnica em Markdown](docs/decisao-tecnica.md) — documento decisório.
- [Decisão técnica em PDF](docs/decisao-tecnica.pdf) — versão PDF do documento decisório.
- [Arquitetura proposta](docs/arquitetura.md) — limites, fluxo lógico, dados, governança e evolução.
- [Demonstração Web T2–T5](web/README.md) — instalação, execução e verificações locais.
- [Saída de avaliação funcional T5](docs/avaliacao-demo.json) — resultado sintético gerado pela CLI.
- [Validação independente T5](.specs/features/t5-avaliacao/validation.md) — 11/11 critérios e evidências de discriminação.
- [Especificação T3 — fallback simulado](.specs/features/t3-fallback/spec.md).
- [Relatório de validação independente T3](.specs/features/t3-fallback/validation.md).
- [Especificação T4 — catálogo de políticas](.specs/features/t4-politicas/spec.md).
- [Relatório de validação independente T4](.specs/features/t4-politicas/validation.md).
- [Ciclo de vida e rollback das políticas T4](docs/ciclo-de-politicas.md).
- [Plano](tasks/plan.md) e [checklist](tasks/todo.md) — etapas futuras e estado.
- [Instruções do trabalho](INSTRUCTIONS.md).
- [Relatório de validação independente T2](.specs/features/t2-primeiro-fluxo/validation.md).

## Estado

**Documentação, ferramenta de geração do PDF e demonstração acadêmica T2–T5 implementadas; produto empresarial não implementado.** T3 passou validação independente (12/12 critérios; 3/3 mutantes mortos); T4 passou validação independente (23/23 critérios; 6/6 mutantes mortos; [relatório](.specs/features/t4-politicas/validation.md)); T5 passou validação independente em 11/11 critérios ([relatório](.specs/features/t5-avaliacao/validation.md)). T2–T4 foram publicadas em `main`; T5 ainda não foi publicada. T6–T8 permanecem pendentes. A demo é local e determinística, baseada em dados sintéticos, sem backend, banco ou LLM no MVP. Resultado funcional não comprova redução de tickets, ROI, CSAT, desempenho com clientes ou prontidão para produção.

Para avaliar T5, entre em `web/` e execute `npm run --silent evaluate`. A CLI Node.js imprime JSON sem cabeçalhos npm. São 14 casos sintéticos com relógio fixo; as métricas têm denominadores explícitos e razão `null` quando o denominador é zero. Códigos de saída: 0 PASS, 1 divergência, 2 erro de configuração. Os eventos pertencem ao benchmark local, não são telemetria de clientes. O oráculo é uma curadoria literal sujeita a erro humano, não garantia de produção ou resultado de negócio. A próxima tarefa planejada é T6, ainda não iniciada.

Antes de redistribuir materiais didáticos de origem, revisar autorização e direitos aplicáveis; nenhuma licença é presumida.

## Regenerar documentos

Requer Linux/WSL, fontes DejaVu em `/usr/share/fonts/truetype/dejavu` e `uv` ou ambiente Python com `reportlab` e `pymupdf`. Para regenerar e conferir paginação e texto do documento decisório:

```sh
uv run --no-project --with reportlab --with pymupdf python tools/render_decision.py --check
```

Este comando gera/verifica o documento, não executa o produto. A verificação deve passar antes da entrega; isso não afirma que já passou.
