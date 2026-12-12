# T2/T3 — demonstração guiada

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

`npm run verify` faz typecheck e build; `npm test` executa os 15 casos de roteamento e a verificação browser contra o servidor Vite já iniciado. A verificação browser percorre os estados inicial, troca e atendimento simulado, com capturas nas larguras 390, 768 e 1440 px, e verifica navegação, reset, controles, avisos, origem dos dados e ausência de chamadas de negócio. As capturas vão para a pasta ignorada `shots/`, criada pelo teste se necessário. Para usar outra pasta, defina `SHOTS_DIR=/caminho/temporario`.

Os scripts usam Chromium no cache do Playwright. Se necessário, instale-o com `npx playwright@latest install chromium` ou informe o executável por `CHROMIUM_PATH=/caminho/do/chromium` ou `CHROME_PATH=/caminho/do/chromium`; ambos os scripts aceitam os dois nomes.

O conteúdo demonstrativo de troca está em `src/data/exchange-policy.json`, importado por `src/data/data.ts`. O browser check intercepta esse módulo apenas em página isolada e serve um fixture sintético alternativo para conferir proveniência. Também valida as ações permitidas nos três estados e rejeita chamadas de negócio/backend, incluindo `fetch` same-origin para `/api/request`; GETs de módulos e HMR do Vite são permitidos.

T3 mostra somente um fallback humano simulado. Não cria ticket, contato, fila ou prazo de atendimento. T4 e fases posteriores continuam pendentes. Não há backend, banco, dados de clientes ou ações reais.
