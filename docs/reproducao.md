# Reprodução da demonstração acadêmica

Este guia separa a verificação do núcleo T5 da execução opcional da interface. Use Linux ou WSL com Node.js 24. O preflight deste repositório usou Ubuntu 26.04 no WSL2, Node.js 24.21.0 e npm 11.19.0. Outras versões do Node 24 são o alvo; navegador e bibliotecas do sistema variam por plataforma.

Os comandos de núcleo partem da raiz do checkout. Na seção de UI, execute o primeiro bloco na raiz e continue em `web/` para instalar Chromium e rodar os comandos subsequentes. Os comandos do servidor e do navegador usam terminais novos e indicam o caminho do projeto.

## 1. Núcleo T5, sem instalação

O avaliador importa TypeScript diretamente pelo Node 24 e usa apenas módulos nativos. Não precisa de `npm ci`, servidor, Chromium ou dependências da aplicação.

```sh
cd web
node --version
npm --version
node scripts/evaluate.mjs
node --test src/lib/resolve-route.test.mjs scripts/evaluate.test.mjs
```

O CLI deve retornar status JSON `PASS`, com 14/14 rotas, 10/10 fallbacks e 4/4 orientações elegíveis. O relógio da fixture é fixo. Esses números descrevem apenas os casos curados, não tráfego, qualidade ou resultado empresarial.

O teste nativo executa 26 testes de domínio e avaliação. Ele cobre os códigos CLI 0 (PASS), 1 (divergência) e 2 (erro de configuração), esquema/privacidade e determinismo. Para conferir a amostra byte a byte:

```sh
node scripts/evaluate.mjs | cmp - ../docs/avaliacao-demo.json
```

O comando não imprime nada quando os bytes coincidem e retorna código zero. `npm run --silent evaluate` é uma alternativa equivalente dentro de `web/`; `--silent` evita cabeçalhos npm no JSON.

## 2. Interface e browser, opcionais

Na raiz do repositório, para typecheck e build, instale as dependências exatas do lockfile. Se `nvm` estiver disponível, use o `.nvmrc` da raiz. Sem `nvm`, use seu gerenciador para disponibilizar Node.js 24:

```sh
nvm install
nvm use
cd web
npm ci
npm run verify
```

O `package-lock.json` fixa `playwright-core` 1.66.0. O projeto não instala o binário Chromium. Instale a revisão de navegador correspondente usando a CLI temporária da mesma versão, sem adicionar dependência ao projeto:

```sh
npx --yes playwright@1.66.0 install chromium
```

Obtenha o caminho compatível com a biblioteca bloqueada e use um diretório temporário para capturas:

```sh
CHROMIUM_PATH="$(node -e 'import(\"playwright-core\").then(({chromium}) => process.stdout.write(chromium.executablePath()))')"
export CHROMIUM_PATH
export SHOTS_DIR=/tmp/opencode/t6-repro-shots
```

Inicie o servidor em um terminal separado na porta isolada 13010. `--strictPort` faz a execução falhar em vez de escolher silenciosamente outra porta:

```sh
cd /caminho/do/projeto/web
PORT=13010 npm run dev -- --host 127.0.0.1 --strictPort
```

Em outro terminal, também em `web/`, execute os testes browser contra essa URL:

```sh
cd /caminho/do/projeto/web
CHROMIUM_PATH="$(node -e 'import("playwright-core").then(({chromium}) => process.stdout.write(chromium.executablePath()))')" \
SHOTS_DIR=/tmp/opencode/t6-repro-shots \
BASE_URL=http://127.0.0.1:13010 npm test
```

Se o projeto estiver em `/mnt/c` no WSL e o watcher não detectar alterações, inicie o servidor com `CHOKIDAR_USEPOLLING=true`. Por exemplo:

```sh
cd /caminho/do/projeto/web
PORT=13010 CHOKIDAR_USEPOLLING=true npm run dev -- --host 127.0.0.1 --strictPort
```

Não encerre processos de servidor de outras sessões. Se a porta 13010 estiver ocupada, escolha outra porta livre e use o mesmo número em `PORT` e `BASE_URL`. Chromium pode falhar quando faltam bibliotecas do sistema; a instalação de dependências do SO requer decisão e privilégios do operador. Este guia não executa `sudo`, `apt` nem instalação automática de bibliotecas.

## 3. PDF decisório, opcional

A validação do PDF usa o script existente e pode regenerar o PDF e prévias. Execute somente numa cópia descartável do projeto, nunca na árvore original:

```sh
uv run --no-project --with reportlab --with pymupdf --with pillow python tools/render_decision.py --check
```

O ambiente requer as fontes DejaVu em `/usr/share/fonts/truetype/dejavu`. `uv` cria o ambiente Python isolado para ReportLab, PyMuPDF e Pillow. Se a fonte ou dependência estiver ausente, registre o requisito ausente e pare. Não use `sudo` ou `apt` automaticamente. Este check não altera nem substitui o PDF-fonte da árvore original.

## Limites e segurança

O relatório contém eventos sintéticos de benchmark, não telemetria de clientes. Não há coleta, integração, ticket, consulta de pedido ou ação financeira. Os 14 casos e o oráculo literal são uma curadoria limitada, sujeita a erro humano. As métricas não demonstram ROI, CSAT, economia, desempenho de atendimento nem prontidão para produção.
