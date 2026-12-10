# AGENTS.md — VENDMAZ

## 1. Contexto obrigatório

Você está trabalhando no projeto VENDMAZ, um site institucional para uma empresa de comércio e representações de materiais de construção, ferramentas, equipamentos e suprimentos industriais.

Antes de implementar qualquer funcionalidade ou modificar componentes, consulte os documentos:

- `docs/PROJECT.md`: objetivo, escopo e requisitos do projeto.
- `docs/DESIGN_SYSTEM.md`: identidade visual e padrões de interface.
- `docs/ARCHITECTURE.md`: tecnologias e padrões arquiteturais.
- `docs/CONTENT.md`: textos, seções e conteúdo comercial.
- `docs/ROADMAP.md`: etapas e prioridades de desenvolvimento.
- `docs/IMAGES.md`: imagens necessárias, caminhos e requisitos de cada arquivo.
- `docs/PENDENCIAS.md`: pendências que dependem de decisão, conteúdo ou configuração externa.

Esses documentos representam as decisões aprovadas para o projeto.

## 2. Regras fundamentais

- Não altere decisões de produto sem autorização.
- Não adicione funcionalidades fora do escopo atual.
- Não transforme o site em um e-commerce.
- Não implemente banco de dados nesta fase.
- Não adicione bibliotecas ou dependências sem autorização.
- Não substitua tecnologias já definidas sem justificativa e aprovação.
- Não invente informações comerciais sobre a VENDMAZ.
- Não invente endereços, e-mails, horários, diferenciais ou características da empresa.
- Não utilize textos fictícios como se fossem informações reais.
- Não faça alterações desnecessárias em arquivos que não fazem parte da tarefa.

## 3. Padrões de programação

- Utilize TypeScript.
- Não utilize `any`.
- Prefira tipagem explícita e interfaces quando apropriado.
- Utilize componentes React funcionais.
- Prefira arrow functions.
- Utilize `export default` para os componentes principais.
- Mantenha os componentes pequenos e com responsabilidades bem definidas.
- Evite duplicação de código.
- Evite abstrações desnecessárias.
- Prefira Server Components no App Router.
- Utilize Client Components somente quando houver necessidade de interatividade.
- Preserve a acessibilidade dos componentes.
- Utilize nomes descritivos para arquivos, funções, componentes e variáveis.

## 4. Interface e identidade visual

A interface deve respeitar integralmente o documento `docs/DESIGN_SYSTEM.md`.

Diretrizes obrigatórias:

- Utilizar a identidade visual da VENDMAZ.
- Priorizar azul-marinho, laranja, branco e cinza.
- Manter aparência industrial moderna e profissional.
- Priorizar legibilidade e hierarquia visual.
- Evitar excesso de efeitos, gradientes e animações.
- Não reproduzir literalmente a propaganda da empresa como layout do site.
- Não utilizar emojis como substitutos de ícones.
- Utilizar ícones consistentes.
- Manter espaçamentos e padrões visuais consistentes.

## 5. Responsividade

Todo componente visual deve considerar:

- Mobile.
- Tablet.
- Desktop.

A implementação deve priorizar uma abordagem mobile-first.

Não aceite layouts com:

- Rolagem horizontal indevida.
- Textos cortados.
- Botões inacessíveis.
- Imagens distorcidas.
- Cards com dimensões inconsistentes.
- Elementos sobrepostos.

## 6. Dependências

Antes de adicionar qualquer pacote:

1. Verifique se a funcionalidade pode ser implementada com recursos existentes.
2. Explique por que a dependência é necessária.
3. Apresente a alternativa sem dependência, quando existir.
4. Aguarde autorização para instalar.

Utilize pnpm como gerenciador de pacotes.

## 7. Qualidade e validação

Após alterações relevantes:

- Execute o ESLint.
- Execute a verificação de TypeScript disponível no projeto.
- Execute o build de produção quando apropriado.
- Corrija erros introduzidos pelas alterações.
- Não ignore erros de lint ou tipagem.
- Não desabilite regras do ESLint para contornar problemas.

Não considere uma tarefa concluída apenas porque o código foi escrito.

## 8. Processo de trabalho

Para cada tarefa:

1. Leia os documentos relacionados.
2. Analise a estrutura atual do projeto.
3. Identifique os arquivos que precisam ser modificados.
4. Apresente brevemente a abordagem.
5. Implemente somente o escopo solicitado.
6. Valide a implementação.
7. Informe os arquivos criados ou modificados.
8. Informe os testes executados e seus resultados.

Se houver conflito entre uma solicitação e uma decisão documentada, sinalize o conflito antes de implementar.

Se faltar uma informação comercial ou técnica necessária, solicite esclarecimento em vez de inventar uma resposta.

## 9. Controle de escopo

O projeto atual é uma landing page institucional de página única.

O objetivo principal é direcionar visitantes para:

- Atendimento comercial pelo WhatsApp.
- Solicitações de orçamento pelo formulário.

Não implementar nesta versão:

- Cadastro de usuários.
- Login.
- Painel administrativo.
- Cadastro dinâmico de produtos.
- Gerenciamento de estoque.
- Carrinho de compras.
- Checkout.
- Pagamentos.
- Pedidos.
- Banco de dados.

Essas funcionalidades pertencem a possíveis fases futuras e não fazem parte do escopo atual.

## 10. Prioridade

Em caso de dúvida, priorize nesta ordem:

1. Requisitos e escopo do projeto.
2. Identidade visual.
3. Experiência do usuário.
4. Simplicidade arquitetural.
5. Manutenibilidade.
6. Otimização e desempenho.

O objetivo é entregar um site institucional profissional, rápido, responsivo e visualmente consistente com a marca VENDMAZ.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
