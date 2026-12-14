# Arquitetura proposta

## Escopo e limites

Esta arquitetura registra uma direção para trabalho futuro; não descreve um sistema já construído nem aprova uma plataforma empresarial.

- **Proposta empresarial:** começar com FAQ revisada, fluxos guiados, caminho humano fácil e mensuração, aproveitando capacidades existentes somente se forem avaliadas como adequadas. Integrações, políticas e canais ainda precisam ser confirmados. Sem integração autorizada, a solução pode exibir apenas um contato oficial validado; abrir esse contato não cria um chamado.
- **Demonstração acadêmica:** exercício local, inteiramente sintético e determinístico. Serve para verificar roteamento e comportamento de fallback, não para provar ROI, redução de tickets, compreensão semântica ou prontidão para produção.

O aviso exibido quando a demonstração simular encaminhamento é: **“Esta é uma simulação. Nenhuma solicitação foi enviada.”** Pedidos reais, consulta de status e outras ações exigiriam API autenticada e aprovada, fora do MVP. Não haverá ação financeira nem agente autônomo.

## Stack aprovada para a demonstração

O formato acadêmico aprovado é uma aplicação Web simples com React, TypeScript, Vite e Tailwind; as políticas serão sintéticas em JSON. O MVP não terá backend, banco de dados ou LLM. Nenhuma versão de ferramenta ou dependência adicional está fixada aqui.

Essa decisão vale somente para a demonstração acadêmica: não aprova plataforma nem stack empresarial. A interface no cliente não é uma fronteira de segurança para uso em produção. Nenhum dado real ou ação de cliente será habilitado por esta escolha.

## Implementação T4 da demonstração

A demo T4 implementa três temas sintéticos (`exchange`, `delivery`, `refund`) no catálogo local [`web/src/data/policy-catalog.json`](../web/src/data/policy-catalog.json). Cada política tem tópico, identidade `(id, version)`, fonte, resposta, estado e vigência UTC `[validFrom, validUntil)`; cada tema tem uma referência ativa explícita. O registro separado [`web/src/data/policy-blocks.json`](../web/src/data/policy-blocks.json) contém revogações e conflitos declarados. Ativações múltiplas também bloqueiam o tema; versões são opacas e não há escolha automática da mais recente. A resolução falha para o fallback humano em vez de usar conteúdo inelegível.

O ciclo de revisão, aprovação, ativação e revogação, e o rollback manual que altera somente a referência ativa enquanto preserva os bloqueios correntes, estão em [`docs/ciclo-de-politicas.md`](ciclo-de-politicas.md). Esses JSON e fluxos são demonstração local, não administração, ledger protegido, autorização ou operação empresarial.

## Avaliação T5 da demonstração

A CLI [`web/scripts/evaluate.mjs`](../web/scripts/evaluate.mjs) executa 14 casos sintéticos no Node.js, sem servidor. Ela clona os JSON atuais de catálogo e bloqueios, usa relógio fixo, e compara resultados com um snapshot literal curado. O snapshot independente pode divergir dos dados de entrada; sua curadoria reduz tautologia, mas não é prova formal. A saída JSON contém eventos do benchmark sintético, não telemetria de clientes. As métricas são funcionais e não demonstram resultado empresarial.

## Visão lógica

Os blocos abaixo são responsabilidades lógicas, não serviços ou componentes já implementados:

```mermaid
flowchart LR
    U[Pessoa / caso sintético] --> I[Interface guiada]
    I --> V[Validação da opção]
    V --> R[Regra de roteamento]
    R -->|orientação| C[Conteúdo]
    C --> CV{Validar aprovação e vigência}
    CV -->|válido| O[Orientação com fonte e versão]
    CV -->|ausente, vencido, revogado ou contraditório| H[Rota humana / fallback]
    R -->|dúvida, inválido ou exceção| H
    O --> E[Evento mínimo de avaliação]
    H --> E
```

O fluxo é: receber uma opção, validá-la, aplicar uma regra explícita e encaminhar para conteúdo vigente ou para o caminho humano. Entrada inválida, regra ausente, conteúdo vencido, revogado ou contraditório não deve produzir orientação; deve resultar em fallback seguro.

## Dados e rastreabilidade

Para a demonstração, regras e conteúdo sintéticos serão representados em JSON:

- **Conteúdo:** identificador, versão, tema, resposta, fonte, situação e vigência. Ser interno e aprovado não significa automaticamente estar autorizado para exibição pública.
- **Regra:** identificador, opção, destino e fallback.
- **Caso de teste sintético:** entrada, rota esperada e conteúdo esperado.
- **Evento de avaliação:** identificador da regra e versão, rota, motivo do fallback, duração técnica e resultado do caso. Não registrar transcrições, nomes, e-mails, pedidos ou identificadores persistentes de clientes.

Telemetria agregada para avaliação deve permanecer separada da auditoria operacional. Uma eventual trilha empresarial restrita pode precisar registrar autoria para governança, mas não deve ser exposta publicamente nem misturada à telemetria. Antes de qualquer dado real, responsáveis precisam definir finalidade, acesso, retenção e descarte. Remover nomes não garante anonimização nem conformidade automática com a LGPD.

## Confiança e operação do conteúdo

Mesmo uma interface de menu precisa validar entradas. Limites de confiança devem separar entrada do usuário, material interno e conteúdo autorizado ao público. Prompt injection pode estar tanto na entrada quanto em documentos; uma eventual etapa generativa não deve executar ferramentas transacionais.

Fluxo proposto de publicação: rascunho → revisão → aprovação → ativação → testes de regressão. Alterações devem ser rastreáveis. Conteúdo vencido, revogado ou em conflito é bloqueado. Rollback só pode restaurar uma versão ainda válida; política revogada não pode ser reativada por rollback. Papéis de editor, aprovador, operador e leitor de métricas são propostas, não contas ou permissões já existentes.

Falhas de regra, conteúdo ou disponibilidade devem preferir fallback a uma resposta sem base. O caminho humano precisa ser visível e validado pela empresa. Na demonstração, qualquer encaminhamento é explicitamente simulado.

## Métricas e avaliação

Na demonstração, medir: casos com rota esperada / casos totais; fallbacks corretos / casos que exigiam fallback; e orientações que usaram versão vigente / orientações totais. Exibir uma resposta não equivale a resolver um caso.

Um piloto real exigiria baseline e comparação em casos ou coortes equivalentes. Definições propostas: primeira resposta útil (não saudação), resolução e recontato em janela previamente definida, satisfação junto da taxa de resposta e custo total por resolução incluindo atendimento humano. Sazonalidade e abandono precisam ser considerados; abandono não é sucesso. O tempo de resposta informado de 9 horas não representa TMA, tempo de resolução ou esforço humano economizado.

## Evolução opcional para LLM

LLM fica desativada por padrão e não faz parte da demonstração mínima. Se evidência futura justificar avaliação, o fluxo conceitual seria: controle de acesso fora do modelo → recuperação de fontes autorizadas e vigentes → geração limitada → verificação → resposta ou abstenção. Ausência de evidência, conflito ou tema fora de escopo deve levar ao humano. Autoconfiança do modelo não é critério confiável; citar uma fonte não prova aderência.

Histórico só poderia ser usado em análise ou testes após tratamento de privacidade autorizado; não é fonte normativa nem material de treinamento automático. Fine-tuning fica fora da etapa inicial. Começar pelo mecanismo de recuperação mais simples que atenda aos testes; banco vetorial e classificador ML não são requisitos.

Antes de qualquer piloto generativo: comparar com regras e revisão humana em benchmark comum; investigar falhas críticas de vazamento, acesso, injection, política revogada ou ação falsa; pactuar limites de custo e latência após baseline; incluir manutenção e supervisão; testar desligamento e fallback para timeout, limite de gasto ou indisponibilidade. Não observar falhas críticas no conjunto acordado não prova segurança total. Testes sintéticos, por si só, não autorizam dados reais.

## Decisões pendentes

Não há dados sobre gargalo operacional, orçamento, plataforma disponível, políticas, dados rotulados ou canais autorizados. A adequação de qualquer plataforma existente depende de levantamento. A stack empresarial permanece desconhecida; a escolha React/TypeScript/Vite/Tailwind e JSON não deve ser extrapolada da demonstração.
