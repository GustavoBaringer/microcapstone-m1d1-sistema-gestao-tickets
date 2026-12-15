# T2–T5 — demonstração guiada e avaliação

Demonstração local, determinística e inteiramente sintética. Não envia solicitações, consulta pedidos nem acessa serviços externos. Verificada com Node 24.21.0; não é sistema de produção e não demonstra resultado empresarial.

## Requisitos e execução

O núcleo de avaliação T5 requer somente Node.js 24 e não exige instalação, servidor ou Chromium:

```bash
cd web
node scripts/evaluate.mjs
node --test src/lib/resolve-route.test.mjs scripts/evaluate.test.mjs
```

Para interface e build, use Node.js 24 (`.nvmrc` na raiz) e instale as versões do lockfile:

```bash
cd web
npm ci
npm run verify
```

Para os testes browser, a versão travada é `playwright-core` 1.66.0. Instale Chromium com a CLI correspondente, sem adicionar dependência ao projeto, e obtenha o executável compatível:

```bash
npx --yes playwright@1.66.0 install chromium
export CHROMIUM_PATH="$(node -e 'import("playwright-core").then(({chromium}) => process.stdout.write(chromium.executablePath()))')"
export SHOTS_DIR=/tmp/opencode/t6-repro-shots
```

Inicie o servidor em terminal separado numa porta isolada:

```bash
PORT=13010 npm run dev -- --host 127.0.0.1 --strictPort
```

No outro terminal, também em `web/`, execute:

```bash
cd /caminho/do/projeto/web
CHROMIUM_PATH="$(node -e 'import("playwright-core").then(({chromium}) => process.stdout.write(chromium.executablePath()))')" \
SHOTS_DIR=/tmp/opencode/t6-repro-shots \
BASE_URL=http://127.0.0.1:13010 npm test
```

`npm run verify` faz typecheck e build. `npm test` executa 26 testes nativos e o browser check, que exige o servidor e Chromium.

No WSL com o projeto sob `/mnt/c`, se o servidor não perceber alterações nos arquivos, reinicie-o com:

```bash
PORT=13010 CHOKIDAR_USEPOLLING=true npm run dev -- --host 127.0.0.1 --strictPort
```

O Vite instalado neste projeto inclui o watcher Chokidar e lê `CHOKIDAR_USEPOLLING` (sem underscore entre `USE` e `POLLING`). Esse ajuste foi verificado neste ambiente WSL; não é uma garantia para todo ambiente.
Se a porta 13010 estiver ocupada, escolha outra porta livre e use o mesmo valor em `PORT` e `BASE_URL`. Não encerre servidores de outras sessões. Capturas vão para o diretório indicado em `SHOTS_DIR`.

O guia [Reprodução T6](../docs/reproducao.md) detalha o fluxo núcleo sem dependências, browser e PDF opcional, além dos limites do preflight.

O catálogo sintético está em [`src/data/policy-catalog.json`](src/data/policy-catalog.json), com políticas de troca, entrega e reembolso e referências `active` explícitas. [`src/data/policy-blocks.json`](src/data/policy-blocks.json) mantém separado o registro corrente de revogações e conflitos. Datas usam UTC canônico e intervalo `[validFrom, validUntil)` (`null` não expira); somente a versão explicitamente ativa pode orientar. Conflito declarado ou ativações múltiplas bloqueiam o tema; não há ordenação de versões nem seleção automática. O browser check testa três temas, proveniência e fixture inelegível, além de rejeitar chamadas de negócio/backend.

O [ciclo T4](../docs/ciclo-de-politicas.md) documenta revisão, aprovação, ativação, revogação e rollback manual. Rollback altera apenas a referência ativa numa cópia do catálogo e preserva o registro corrente de bloqueios; uma versão revogada não é reativada. A demo não cria ticket, contato, fila ou prazo de atendimento. T4 passou validação independente; T5 passou validação independente (11/11 critérios; [relatório](../.specs/features/t5-avaliacao/validation.md)). Não há backend, banco, dados de clientes ou ações reais.

## Avaliação funcional T5

Node.js 24 executa o avaliador headless, sem servidor:

```bash
npm run --silent evaluate
node --test scripts/evaluate.test.mjs
```

O bloco é headless: `npm test` completo também executa a verificação browser e requer Chromium e servidor conforme os passos de setup acima.

`npm run --silent evaluate` imprime somente JSON. A fixture fechada [`scripts/evaluation-cases.json`](scripts/evaluation-cases.json) contém 14 casos sintéticos, e cada execução invoca o resolver uma vez por caso. Saída/código: `PASS`/0, divergência `FAIL`/1 ou manifesto/configuração inválida `ERROR`/2. `--manifest caminho.json` seleciona outra fixture com o mesmo esquema estrito.

`routeAccuracy` é rotas iguais / casos executados; `fallbackCorrectness` é humano com motivo correto / casos esperados humanos; `eligibleOrientationRate` é metadados elegíveis / todas as rotas observadas como orientação. Denominador zero produz `null`. Elegibilidade usa a referência observada contra snapshot literal e conjunto elegível curado. `payloadMatch` usa fonte e corpo da referência esperada, separadamente da elegibilidade observada e da identidade privada exigida para PASS. O conjunto é uma curadoria sintética sujeita a erro humano, não uma prova formal nem garantia empresarial.

Os catálogos e registros de entrada são cópias dos JSON atuais da aplicação; apenas os dois cenários de rollback acrescentam a versão histórica literal `0.9.0`. O snapshot do oráculo não é atualizado desses arquivos. `reasonMatch` é `null` em orientação. Toda orientação observada conta no denominador de elegibilidade, mas só saída estruturalmente válida, coerente com o snapshot e elegível no cenário entra no numerador. `payloadMatch` é `null` quando não há orientação esperada e observada; payload inválido ou diferente da referência esperada produz `false`.

O relatório contém apenas IDs e valores sintéticos allowlisted; não inclui entrada, resposta, fonte, texto livre, dados de pessoa/pedido, mensagens ou stack de exceções. O exemplo [`../docs/avaliacao-demo.json`](../docs/avaliacao-demo.json) registra uma saída real do CLI. Esta avaliação testa o núcleo puro do resolver, não o browser nem produção.
