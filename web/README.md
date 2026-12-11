# T2 — demonstração de troca

Demonstração local, determinística e inteiramente sintética. Não envia solicitações, consulta pedidos nem acessa serviços externos. Verificada com Node 24.21.0; não é sistema de produção e não demonstra resultado empresarial.

## Requisitos e execução

Requer Node.js 24 e npm. Na pasta `web/`:

```bash
npm ci
npm run dev
```

Abra `http://localhost:13000`. Mantenha esse servidor em execução e use outro terminal, também em `web/`, para as verificações. Para escolher outra porta, defina `PORT` ao iniciar o servidor e use a mesma URL em `BASE_URL` nos testes.

## Verificações

```bash
npm run verify
npm test
```

`npm run verify` faz typecheck e build; `npm test` executa a verificação do fluxo contra o servidor Vite já iniciado e grava capturas dos estados inicial e resposta em 390, 768 e 1440 px na pasta ignorada `shots/`. O teste cria essa pasta se ainda não existir. Para manter as capturas fora dela, `SHOTS_DIR=/caminho/temporario npm test`.

Os scripts usam Chromium no cache do Playwright. Se necessário, instale-o com `npx playwright@latest install chromium` ou informe o executável por `CHROMIUM_PATH=/caminho/do/chromium` ou `CHROME_PATH=/caminho/do/chromium`; ambos os scripts aceitam os dois nomes.

O conteúdo demonstrativo está em `src/data/exchange-policy.json`, importado por `src/data/data.ts`. Além dos valores esperados e sua visibilidade, `npm test` intercepta esse módulo apenas em uma página isolada e serve um fixture sintético alternativo para comprovar a origem dinâmica da resposta e proveniência. O check também valida os controles permitidos nos dois estados e rejeita chamadas de negócio/backend, incluindo `fetch` para `/api/request` na mesma origem; GETs dos módulos e HMR do Vite permanecem permitidos.

T2 cobre somente o fluxo guiado sintético. Entradas inválidas e fallback humano (T3), ampliação de temas e versionamento (T4) e demais fases continuam pendentes. Não há backend, banco, dados de clientes ou ações reais.
