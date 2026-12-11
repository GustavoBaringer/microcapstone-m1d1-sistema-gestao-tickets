# Micro-capstone: suporte ao cliente

## Objetivo

Avaliar alternativas para o suporte de uma empresa de e-commerce de médio porte. O caso informa cerca de 25 mil tickets por mês, tempo de resposta de 9 horas, custo alto e satisfação em queda. Esses dados não identificam gargalo, TMA, tempo de resolução, orçamento, plataforma, políticas ou dados rotulados.

## Direção recomendada

No curto prazo, avaliar FAQ revisada e fluxos guiados por regras, com caminho humano fácil e mensuração, aproveitando plataforma existente apenas se adequada. Não recomendar ML ou LLM inicialmente. Uma futura avaliação de LLM exigiria evidência, benchmark e gates de segurança.

## Documentos

- [Decisão técnica em Markdown](docs/decisao-tecnica.md) — documento decisório.
- [Decisão técnica em PDF](docs/decisao-tecnica.pdf) — versão PDF do documento decisório.
- [Arquitetura proposta](docs/arquitetura.md) — limites, fluxo lógico, dados, governança e evolução.
- [Plano](tasks/plan.md) e [checklist](tasks/todo.md) — etapas futuras e estado.
- [Instruções do trabalho](INSTRUCTIONS.md).

## Estado

**Documentação e ferramenta de geração do PDF; implementação do produto não iniciada.** A stack aprovada para a demonstração é Web simples com React + TypeScript, Vite e Tailwind, usando políticas sintéticas em JSON, sem backend, banco ou LLM no MVP. O próximo passo planejado é T2, o primeiro fluxo guiado; não há comandos de execução do produto ainda. A demonstração será local e determinística. Seu resultado funcional não comprova redução de tickets, ROI, desempenho com clientes ou prontidão para produção.

Antes de redistribuir materiais didáticos de origem, revisar autorização e direitos aplicáveis; nenhuma licença é presumida.

## Regenerar documentos

Requer Linux/WSL, fontes DejaVu em `/usr/share/fonts/truetype/dejavu` e `uv` ou ambiente Python com `reportlab` e `pymupdf`. Para regenerar e conferir paginação e texto do documento decisório:

```sh
uv run --no-project --with reportlab --with pymupdf python tools/render_decision.py --check
```

Este comando gera/verifica o documento, não executa o produto. A verificação deve passar antes da entrega; isso não afirma que já passou.
