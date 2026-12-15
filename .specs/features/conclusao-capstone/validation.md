# Conclusão capstone — validação independente

**Veredito: PASS.** Os oito critérios documentais foram conferidos; núcleo T5, UI opcional e PDF passaram na cópia isolada. O plano T7 permanece NO-GO para execução empresarial. T8 não adota LLM; não houve benchmark de LLM.

**Data**: 2026-12-15  
**Spec**: `.specs/features/conclusao-capstone/spec.md`  
**Commit validado**: `35d83f1f37ad57ba0e3f02cb843eb4f628048ec6`  
**Verificador**: independente (autor ≠ verificador)  
**Isolamento**: `git archive` do commit acima em `/tmp/opencode/capstone-final-verifier-35d83f1`; sem `.git` e sem `web/node_modules` antes de `npm ci`.

## Conclusão das tarefas

| Tarefa | Estado | Evidência |
|---|---|---|
| T6 — reprodução | ✅ Concluída | CLI, testes headless, comparação byte a byte, UI/browser e PDF executados na cópia descartável. |
| T7 — plano acadêmico | ✅ Entregue; piloto real bloqueado | Matriz de gates e métricas propostas em `docs/plano-piloto.md:15-62`; nenhum dado ou autorização empresarial presumido. |
| T8 — decisão LLM | ✅ Documentada | Não adotar nem implementar agora; nenhuma comparação/medição de LLM realizada (`docs/decisao-llm.md:5-31`). |
| T12 — publicação | ⏳ Pendente | Depende deste QA e do gate de estado; nenhuma publicação foi feita nesta validação. |

## Critérios de aceitação ancorados na spec

| Critério | Resultado definido | Evidência independente | Resultado |
|---|---|---|---|
| FINAL-01: núcleo em cópia limpa com Node 24 | CLI `PASS`; rotas 14/14, fallbacks 10/10, elegibilidade 4/4 | `docs/reproducao.md:7-21`; `web/scripts/evaluate.test.mjs:14-23` confirma valores exatos. Comando `node scripts/evaluate.mjs` em Node `v24.21.0`: `PASS`, 14/14, 10/10, 4/4. | ✅ PASS |
| FINAL-02: CLI igual à amostra | Saída idêntica byte a byte a `docs/avaliacao-demo.json` | `docs/reproducao.md:21-27`; duas execuções `node scripts/evaluate.mjs` comparadas entre si e com a amostra via `cmp`: ambas as comparações passaram. | ✅ PASS |
| FINAL-03: UI/browser opcional documentado | `npm ci`, Chromium da versão `playwright-core` 1.66.0 e servidor isolado/URL correspondente | `docs/reproducao.md:29-83`; `web/README.md:23-55`; `web/package-lock.json` fixa `playwright-core` 1.66.0. `npm ci` e `npm run verify` passaram. Chromium instalado pela CLI temporária 1.66.0; `npm test` passou contra servidor da cópia em `127.0.0.1:13010`. | ✅ PASS |
| FINAL-04: check PDF opcional e seguro | Comando em cópia descartável, DejaVu/deps Python, sem instalação privilegiada | `docs/reproducao.md:85-93`; executado `uv run --no-project --with reportlab --with pymupdf --with pillow python tools/render_decision.py --check` na cópia: `OK: 6 páginas A4`. Hash do PDF real antes/depois: `798c0fd7683da9bb021ce26fa833352f0c6fdca5d6f89a88a8a96562bd534283`. | ✅ PASS |
| FINAL-05: plano de avaliação sem dados inventados | Baseline comparável; primeira resposta útil; resolução/recontato em janela pactuada; satisfação com taxa; TCO por resolução incluindo custo humano; riscos, papéis e parada | `docs/plano-piloto.md:15-28` define oito gates e papéis propostos, sem nomes; `:42-60` define métricas, horizontes a pactuar e condições de parada/rollback. Conferência documental; não é execução de piloto. | ✅ PASS |
| FINAL-06: bloquear dados reais sem aprovações | Sem finalidade, acesso, retenção, descarte e autorização aprovados, piloto/dados reais seguem bloqueados | `docs/plano-piloto.md:5-7` declara NO-GO; `:19-28` mantém gates pendentes; `:30-40` afirma que fases não foram executadas/autorizadas. | ✅ PASS |
| FINAL-07: não adotar LLM agora | Decisão explícita por falta de evidência empresarial que justifique comparar com baseline de regras | `docs/decisao-llm.md:5-17` declara a decisão, limites da fixture e ausência de benchmark, tokens, latência/custo ou implementação. | ✅ PASS |
| FINAL-08: condições para comparação futura | Benchmark comum, revisão humana e controles de segurança antes de adoção; RAG/ACL/histórico com limites | `docs/decisao-llm.md:19-31` lista evidência, gates de comparação e controles; afirma que comparação não autoriza implantação automática. | ✅ PASS |

**Estado**: 8/8 critérios conferidos, sem lacuna de precisão. T7/T8 são verificações de entrega documental, não alegações de eficácia empresarial.

## Gates executados

- `node scripts/evaluate.mjs`: PASS; 14/14 rotas, 10/10 fallbacks, 4/4 elegibilidades.
- `node --test src/lib/resolve-route.test.mjs scripts/evaluate.test.mjs`: 26 passaram, 0 falharam, 0 ignorados.
- `cmp` de duas saídas independentes e `docs/avaliacao-demo.json`: bytes idênticos.
- `npm ci`: PASS em cópia limpa; 42 pacotes instalados, 0 vulnerabilidades reportadas.
- `npm run verify`: PASS (typecheck e build).
- `npm test`: 26/26 testes nativos e browser PASS: três temas, fallback humano, provenance, fixtures expiradas/revogadas/múltipla ativação em fail-closed. Servidor restrito à cópia/porta 13010; screenshots gravados em `/tmp/opencode/capstone-final-verifier-35d83f1/shots`.
- `uv run ... tools/render_decision.py --check`: PASS; 6 páginas A4 e prévias/cópia descartável. DejaVu já disponível; nenhuma instalação privilegiada.
- Navegador baixado pela CLI Playwright temporária, não incluída como dependência do projeto. O instalador excedeu 120 s ao baixar o headless shell e foi interrompido; o Chromium principal compatível já estava disponível e os testes browser passaram com ele. A cache nativa do browser/OS foi reutilizada; somente `web/node_modules` da cópia começou ausente. Portanto, isto não afirma que o sistema operacional estava limpo.

## Sensor de discriminação

| Falha injetada em scratch | Checagem | Resultado |
|---|---|---|
| Alterado somente `docs/avaliacao-demo.json` na cópia, numerador esperado de rotas 14 → 13 | CLI sem alteração ainda calculou 14/14 e retornou 0; `cmp` CLI/amostra retornou 1 por divergência de bytes. A falha foi detectada como mismatch, não erro de sintaxe/configuração. | ✅ Mutante morto |

Sensor 1/1. A amostra foi restaurada da árvore versionada na cópia; scratch descartável. T5 é imutável no commit candidato e seu sensor anterior continua documentado em `.specs/features/t5-avaliacao/validation.md:53-64` (3/3 mutantes de código mortos e fault de rótulo detectado); não foi duplicado.

## Limites e integridade

- A evidência T5 é uma fixture sintética curada de 14 casos. Não demonstra atendimento a uma empresa, cobertura de tickets, TMA, resolução empresarial, ROI, CSAT ou prontidão de produção.
- O enunciado menciona resposta média de 9 horas; o plano corretamente esclarece que não é TMA nem tempo de resolução (`docs/plano-piloto.md:11`).
- Não houve piloto, coleta de dados reais, integração empresarial, benchmark de LLM, medição de tokens/latência/custo de modelo nem acesso a provedor.
- Head local permaneceu `35d83f1f37ad57ba0e3f02cb843eb4f628048ec6`; `git status --porcelain=v1` estava vazio antes e depois das verificações. Nenhum processo da porta 13000 foi tocado; o servidor próprio da porta 13010 foi encerrado. Hash do PDF real permaneceu igual.
- Alteração permitida nesta árvore: somente este relatório. Sem commit ou push.

## Resultado

**Overall: ✅ PASS para QA acadêmico e documental de T6–T8.**  
**Próximo gate:** executar `python3 /home/gustavopereira/.config/opencode/skills/tlc-spec-driven/scripts/validate_state.py conclusao-capstone --root /mnt/c/Users/gustavo.pereira01/Downloads/faculdade/micro-capstone/md-d1`; publicação T12 continua condicionada ao gate e à decisão do responsável.  
**NO-GO empresarial:** permanece até baseline, autorização, finalidade, acesso, retenção/descarte, plataforma/canal, responsáveis e demais aprovações do plano. Nenhuma data ou gate foi presumido como concluído.
