## Validation: T4 - PASS

**Date**: 2026-12-11  
**Spec**: `.specs/features/t4-politicas/spec.md`  
**Diff range**: `e102b1135d637841ec01f11ec0677765e5db1ea7..a5d56c65a702d275b026c75c4511a14e7a9eb480`  
**Verifier**: independente; autor ≠ verificador. Segunda rodada após correção dos gaps da rodada 1.

## Escopo

Diff de rodada 2 contém `web/scripts/check-flow.mjs` e a nota de cobertura de `.specs/features/t4-politicas/spec.md`; App, resolver, dados e restante do diff T4 não mudaram desde `637b039165efb103697c864d0cd700d45e42c884`. Revalidei os 23 critérios contra o contrato e o código atual. Não inferi segurança de produção: os gates são verificações funcionais da demo local.

## Spec-anchored acceptance criteria

Resultados esperados derivam literalmente de `.specs/features/t4-politicas/spec.md:47-73`. Cada critério abaixo tem expressão/assertiva independente associada. Não avaliei apenas nomes de testes.

| POLICY | Outcome especificado | `arquivo:linha` + assertion/outcome | Resultado |
|---|---|---|---|
| 01 | `human` produz `{route:"human",reason:"requested"}` antes de relógio/dados | `web/src/lib/resolve-route.test.mjs:78-80` — `assertHuman(resolveRoute("human", null, null, Number.NaN), "requested")` | PASS |
| 02 | Para entrada válida, só o tópico exato é avaliado | `web/src/lib/resolve-route.test.mjs:69-75` — por cada tópico, igualdade profunda com orientação desse mesmo tópico | PASS |
| 03 | Entrada que não seja tópico exato nem `human` resulta `unknown_option`, sem trim/coerção | `web/src/lib/resolve-route.test.mjs:82-100` — maiúsculas, espaços, tipos e wrappers esperam exatamente `unknown_option` | PASS |
| 04 | Relógio inválido resulta `invalid_clock` antes de inspecionar estrutura | `web/src/lib/resolve-route.test.mjs:104-114` — NaN, infinitos, fracionário e fora do limite esperam `invalid_clock` com dados nulos | PASS |
| 05 | Catálogo/registro malformado em qualquer lugar resulta `invalid_data` | `web/src/lib/resolve-route.test.mjs:117-169` — cada fixture estruturalmente inválida espera `invalid_data` | PASS |
| 06 | Conflito declarado ou múltiplas ativações do tópico resulta `conflict` | `web/src/lib/resolve-route.test.mjs:177-183` — ativação duplicada e conflito declarado esperam `conflict` | PASS |
| 07 | Nenhuma ativação resulta `missing_activation` | `web/src/lib/resolve-route.test.mjs:172-175` — catálogo sem ativação exchange espera `missing_activation` | PASS |
| 08 | Referência inexistente ou de política de outro tópico resulta `missing_policy` | `web/src/lib/resolve-route.test.mjs:185-191` — ambas as identidades esperam `missing_policy` | PASS |
| 09 | Ativação revogada resulta `revoked` antes dos gates de status/vigência | `web/src/lib/resolve-route.test.mjs:194-201` — política revogada, draft e fora da vigência espera `revoked` | PASS |
| 10 | Ativação não aprovada resulta `not_approved` | `web/src/lib/resolve-route.test.mjs:203-206` — status review e início futuro espera `not_approved` | PASS |
| 11 | `now < validFrom` resulta `not_yet_valid`; início é inclusivo | `web/src/lib/resolve-route.test.mjs:208-220` — instante anterior espera `not_yet_valid`, instante inicial espera orientation | PASS |
| 12 | `now >= validUntil` não nulo resulta `expired`; fim é exclusivo | `web/src/lib/resolve-route.test.mjs:212-229` — igualdade com o fim espera `expired`, milissegundo anterior orienta | PASS |
| 13 | Elegível retorna orientação e preserva campos string originais | `web/src/lib/resolve-route.test.mjs:32-75,264-285` — igualdade profunda para os três payloads literais; strings com espaços retornam sem alteração | PASS |
| 14 | Usa exclusivamente a ativação exata; sem seleção latest/alternativa | `web/src/lib/resolve-route.test.mjs:232-250` — versão anterior só orienta após referência ativa explícita; expirada retorna `expired` | PASS |
| 15 | Não muta catálogo/registro; fallback não retorna política | `web/src/lib/resolve-route.test.mjs:15-18,264-285` — `policy` ausente do fallback; fixtures congeladas continuam iguais | PASS |
| 16 | Rollback de cópia muda só referência ativa, preserva bloqueios correntes e não reativa revogação | `web/src/lib/resolve-route.test.mjs:287-322` — políticas/bloqueios comparados antes/depois; identidade revogada ainda resulta `revoked` | PASS |
| 17 | Botões de troca/entrega/reembolso renderizam somente campos da política resolvida, com payload controlado exato | `web/scripts/check-flow.mjs:13-27,87-98,196-215` — valores literais, conteúdo/metadados exatos, e fixture interceptada muda resposta/fonte/ID/versão renderizados | PASS |
| 18 | Fallback exibe `ATENDIMENTO SIMULADO`, título e mensagem literais, sem payload bloqueado; inclui fixtures inelegíveis | `web/scripts/check-flow.mjs:101-115,219-239` — rótulo exact count 1 e visible; título/mensagem exact count 1; payload de cada tema bloqueado ausente; testes de navegador executam expirada/revogada/conflito | PASS |
| 19 | Cada estado exibe uma ocorrência de cada aviso do cabeçalho, painel e rodapé | `web/scripts/check-flow.mjs:28-34,63-69,76-116,156-183` — lista contém os cinco textos exatos; `assertNotices` exige count 1 e visible e é chamada em start/orientation/human | PASS |
| 20 | Navegação sem ponteiro e transições restritas por estado | `web/scripts/check-flow.mjs:53-61,76-116,163-183` — nomes/conjunto exato dos controles por estado; aciona temas e transições via Enter/Space | PASS |
| 21 | Reset limpa seleção para início; ação humana exibe estado T3 | `web/scripts/check-flow.mjs:76-115,163-183` — estado inicial verifica ausência de payload anterior; testes acionam humano/reset e conferem conteúdo | PASS |
| 22 | Sem overflow em 390/768/1440 nos três estados e um link `#inicio` | `web/scripts/check-flow.mjs:53-61,118-125,156-183` — igualdade `scrollWidth === width`; um link e `href="#inicio"` por estado | PASS |
| 23 | Sem formulários, armazenamento pessoal ou serviços de negócio; sem alegar controles inexistentes | `web/scripts/check-flow.mjs:71-74,127-132,185-193` — forms/storage vazios; requests externos, XHR/fetch, métodos não GET/API e sockets fora do Vite proibidos; módulos locais confirmados | PASS |

**Cobertura**: 23/23 ACs com outcome definido e assertion compatível. Sem gaps de precisão da especificação.

## Gate independente

- **Comando**: `npm test` em `web/`
- **Resultado**: PASS, 12 grupos Node, 12 pass, 0 falhas, 0 skips; Playwright passou fluxo UI, proveniência e fixtures browser de expiração, revogação e ativação conflitante.
- **Build/typecheck**: `npm run verify` não repetido; evidência anterior verde continua aplicável, pois `App.tsx`, resolver, tipos e configuração/build não mudaram nesta rodada. Apenas o script MJS de teste e nota de cobertura da spec mudaram.
- **Porta 13000**: servidor preexistente deixado em execução, sem reiniciar/parar.
- **Test count anterior**: não estimado, sem declaração de delta.

## Discrimination sensor

As quatro mutações do primeiro passe foram reutilizadas como evidência, não repetidas: A fim de vigência inclusivo; B revogação ignorada; C multiplicidade ignorada; D UI retornando política bruta. Na rodada 1, os testes correspondentes falharam por assertions de boundary/revoked/conflict/fallback; testes/resolver/UI correspondentes permaneceram inalterados desde então. A alteração do script nesta rodada só acrescentou as assertions de label e avisos, não removeu nem enfraqueceu essas proteções.

Duas mutações novas foram executadas contra cópias `git archive a5d56c65...` em `/tmp/opencode/t4-verifier-round2/m1..m2`, com `node_modules` reutilizado via symlink e Vite próprio nas portas 13105/13106. Cada mutation alterou somente o texto de UI indicado; script de teste permaneceu igual ao HEAD.

| Sensor | Mutação de comportamento em scratch | Asserção que a detectou | Resultado |
|---|---|---|---|
| A | Trocar somente o texto de `ATENDIMENTO SIMULADO` por `ATENDIMENTO HUMANO SIMULADO` no App | `web/scripts/check-flow.mjs:102-104` exige seletor textual exato, count 1 e visible; Playwright exit 1 com `actual: 0, expected: 1` | KILLED |
| B | Trocar somente `CONTEÚDO SINTÉTICO · SEM OPERAÇÃO REAL` no App | `web/scripts/check-flow.mjs:63-69` exige cada texto de `notices` uma vez e visível; Playwright exit 1, `uma ocorrência do aviso...`, `actual: 0, expected: 1` | KILLED |

**Resumo dos sensores**: 6/6 mortos, sendo 4 reutilizados do primeiro passe e 2 executados nesta rodada. Ambos novos falharam em assertion comportamental, não por erro de sintaxe, indisponibilidade do servidor ou infraestrutura. Scratch descartável; processos das portas de teste encerrados. Estado real preservado além deste relatório.

## Limites e qualidade

`docs/ciclo-de-politicas.md:5-7,21-30,32-34` documenta fixtures locais, ativação/rollback e limites sem persistência/ACL/integração; consistente com escopo. `validate.md`, `sub-agents.md` e `coding-principles.md` foram consultados no skill `tlc-spec-driven`. Nenhuma conclusão de autorização, proteção contra editor do cliente, compliance ou prontidão de produção foi derivada dos testes.

## Veredicto

**PASS** — 23/23 POLICY cobertos, gate independente verde, 6/6 sensores mortos (4 reusados + 2 novos). Rodada sem alterações de código de produção, estado, commit ou push.
