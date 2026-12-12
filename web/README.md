# T2–T4 — demonstração guiada

Demonstração local, determinística e inteiramente sintética. Não envia solicitações, consulta pedidos nem acessa serviços externos. Verificada com Node 24.21.0; não é sistema de produção e não demonstra resultado empresarial.

## Requisitos e execução

Requer Node.js 24 e npm. Na pasta `web/`:

```bash
npm ci
npm run dev
```

Abra `http://localhost:13000`. Mantenha esse servidor em execução e use outro terminal, também em `web/`, para as verificações. Para escolher outra porta, defina `PORT` ao iniciar o servidor e use a mesma URL em `BASE_URL` nos testes.

No WSL com o projeto sob `/mnt/c`, se o servidor não perceber alterações nos arquivos, reinicie-o com:

```bash
CHOKIDAR_USEPOLLING=true npm run dev -- --host 127.0.0.1 --port 13000 --strictPort
```

O Vite instalado neste projeto inclui o watcher Chokidar e lê `CHOKIDAR_USEPOLLING` (sem underscore entre `USE` e `POLLING`). Esse ajuste foi verificado neste ambiente WSL; não é uma garantia para todo ambiente.

## Verificações

```bash
npm run verify
npm test
```

`npm run verify` faz typecheck e build; `npm test` executa 12 testes de domínio e a verificação browser contra o servidor Vite já iniciado. A verificação browser percorre os estados inicial e de orientação para troca, entrega e reembolso, além do atendimento humano, em larguras de 390, 768 e 1440 px; verifica navegação, reset, controles, avisos, proveniência e ausência de chamadas de negócio. As capturas vão para a pasta ignorada `shots/`, criada pelo teste se necessário. Para usar outra pasta, defina `SHOTS_DIR=/caminho/temporario`.

Os scripts usam Chromium no cache do Playwright. Se necessário, instale-o com `npx playwright@latest install chromium` ou informe o executável por `CHROMIUM_PATH=/caminho/do/chromium` ou `CHROME_PATH=/caminho/do/chromium`; ambos os scripts aceitam os dois nomes.

O catálogo sintético está em [`src/data/policy-catalog.json`](src/data/policy-catalog.json), com políticas de troca, entrega e reembolso e referências `active` explícitas. [`src/data/policy-blocks.json`](src/data/policy-blocks.json) mantém separado o registro corrente de revogações e conflitos. Datas usam UTC canônico e intervalo `[validFrom, validUntil)` (`null` não expira); somente a versão explicitamente ativa pode orientar. Conflito declarado ou ativações múltiplas bloqueiam o tema; não há ordenação de versões nem seleção automática. O browser check testa três temas, proveniência e fixture inelegível, além de rejeitar chamadas de negócio/backend.

O [ciclo T4](../docs/ciclo-de-politicas.md) documenta revisão, aprovação, ativação, revogação e rollback manual. Rollback altera apenas a referência ativa numa cópia do catálogo e preserva o registro corrente de bloqueios; uma versão revogada não é reativada. A demo não cria ticket, contato, fila ou prazo de atendimento. T4 passou os gates do autor e aguarda validação independente; T5 e fases posteriores continuam pendentes. Não há backend, banco, dados de clientes ou ações reais.
