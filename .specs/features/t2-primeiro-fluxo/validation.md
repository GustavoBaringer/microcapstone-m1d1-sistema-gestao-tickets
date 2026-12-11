# T2 — Primeiro fluxo guiado: troca

## Validation — PASS

O gate browser passou e os nove critérios têm asserts alinhados à spec. Os cinco mutantes considerados foram mortos.

**Data:** 2026-12-11  
**Spec:** `.specs/features/t2-primeiro-fluxo/spec.md` (resultados literais FLOW-01..09 preservados)  
**Diff:** `20feb4c1863cbba210dade8cb2297303e2e43122..1c5aeac2d9d20cb20a31ea80224427bc59309d16`  
**Rodada atual:** validação independente da correção commit `1c5aeac2d9d20cb20a31ea80224427bc59309d16`; mudanças verificadas desde `1aeb992c6f0616cdcd99d4bc36fb05652c955683`.

## Acceptance criteria

| AC | Resultado literal da spec | Evidência `arquivo:linha` e assert | Resultado |
|---|---|---|---|
| FLOW-01 | Início contém “Demonstração acadêmica”, “Dados e políticas fictícios” e botão “Como funciona a troca?” | `web/scripts/check-flow.mjs:73-83` — por role/nome, controles exatos permitidos, avisos com contagem 1 e visíveis. | PASS |
| FLOW-02 | Exibir exatamente a orientação especificada | `web/scripts/check-flow.mjs:12-13,88-90` — texto esperado literal, locator exato, contagem 1 e visível. | PASS |
| FLOW-03 | Aviso “Esta é uma simulação. Nenhuma solicitação foi enviada.” visível em ambos os estados | `web/scripts/check-flow.mjs:77-80,103-106` — cada aviso com contagem 1 e visibilidade verdadeira nos dois estados. | PASS |
| FLOW-04 | Resposta identifica “Política fictícia de trocas”, `POL-TROCA-DEMO` e `1.0.0` | `web/scripts/check-flow.mjs:15,91-95` — valores esperados literais, cada um com contagem 1 e visível. | PASS |
| FLOW-05 | Texto e metadados apresentados vêm do JSON local aprovado, sem alegação de política real | `web/scripts/check-flow.mjs:139-162` — intercepta o módulo JSON com fixture alternativa; exige que todos os valores alternativos sejam visíveis e que a resposta canônica não apareça. `web/src/App.tsx:3`, `web/src/data/data.ts:1,3` comprovam o caminho de importação. | PASS |
| FLOW-06 | Sem captura pessoal/documental, consulta de pedido, ticket, ação financeira ou serviço/backend externo | `web/scripts/check-flow.mjs:33-43` — allowlist dos únicos controles interativos, link inicial e botão nativo do estado; `:45-53,120-135` — detector cobre cross-origin, fetch/XHR/ping/EventSource, métodos não-GET, `/api/` same-origin e WebSockets fora do HMR local; `:136` verifica ausência de armazenamento. | PASS |
| FLOW-07 | Voltar limpa resposta e permite repetir | `web/scripts/check-flow.mjs:111-118` — após Space, resposta tem contagem 0, início existe e recebe foco; Enter reapresenta resposta e proveniência. | PASS |
| FLOW-08 | Controles semânticos operáveis por teclado | `web/scripts/check-flow.mjs:25-31,33-43,85-87,96-98,111-116` — Tab alcança botões; Enter/Space ativam início e retorno; role e botão nativo verificados. | PASS |
| FLOW-09 | Sem overflow horizontal em 390, 768 e 1440 px | `web/scripts/check-flow.mjs:73-75,100-102` — largura do documento deve igualar cada viewport no início e resposta. | PASS |

**Cobertura:** 9/9 ACs cobertos com resultado esperado específico. T3/T4 continuam fora do escopo.

## Gate

- **Comando:** em `web/`, `BASE_URL=http://localhost:13000 SHOTS_DIR=/tmp/opencode/t2-verifier-r2-baseline-shots npm test`
- **Resultado:** PASS; `check-flow.mjs` reportou FLOW-01..09. Chromium rodou o fluxo contra o servidor indicado, sem alterar ou encerrar esse servidor.
- **Testes omitidos:** nenhum. Gate typecheck/build não repetido nesta rodada; a verificação pedida foi `npm test`.
- **Integridade:** o script já existia no commit anterior; esta correção ampliou seus asserts, sem remover testes.

## Discrimination sensor

Dois sensores novos executados em cópias isoladas de `HEAD` sob `/tmp/opencode/t2-verifier-r2`; os testes e JSON permaneceram intactos. Cada cópia usou dependências preinstaladas via symlink e Vite em porta isolada. O teste de baseline passou antes dos sensores.

| Mutante | Alteração no scratch | Resultado |
|---|---|---|
| R2-A | `web/src/App.tsx:59`: substituir resposta dinâmica por literal canônica, que passa o fluxo principal mas ignora JSON alternativo | KILLED, exit 1 em `web/scripts/check-flow.mjs:159`: fixture alternativa esperada teve contagem 0. |
| R2-B | `web/src/App.tsx:51`: no clique, disparar `fetch('/api/request').catch(() => {})` | KILLED, exit 1 em `web/scripts/check-flow.mjs:130`: guard reportou duas chamadas same-origin `/api/request`; sem erro de sintaxe, console ou servidor. |

**Sensores anteriores reutilizados:** 3/3 mortos na rodada independente do commit `1aeb992c6f0616cdcd99d4bc36fb05652c955683` (resposta incorreta, versão `9.9.9`, aviso alterado). App e dados não mudaram desde aquela rodada; os asserts correspondentes permanecem no teste atual (`web/scripts/check-flow.mjs:77-95`) e foram preservados pela extensão. Total: 5 mutantes considerados, 5 mortos, 0 sobreviventes.

As cópias, capturas e servidores scratch foram descartados; apenas os processos exatos desta rodada foram encerrados. As portas scratch ficaram livres.

## Limites

Evidência exclusivamente funcional e sintética. Não demonstra desempenho ou resultado empresarial, nem segurança de uma aplicação de produção.

## Estado da árvore

O baseline `git status --porcelain=v1` continha somente este `validation.md` não rastreado. A validação não alterou outros arquivos reais, não criou commits e não fez push.
