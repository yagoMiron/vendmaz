# VENDMAZ — Development Roadmap

## 1. Objetivo

Este documento define as etapas de desenvolvimento do site institucional VENDMAZ.

O desenvolvimento deverá acontecer de forma incremental.

Não implementar etapas futuras antecipadamente.

## 2. Status geral

Status atual:

Fase 2 (Design system e estrutura global) concluída, aguardando validação. Próxima etapa: Fase 3.

## 3. Fase 1 — Inicialização

Objetivo:

Preparar a estrutura técnica do projeto.

Tarefas:

- [x] Criar projeto Next.js.
- [x] Configurar TypeScript.
- [x] Configurar Tailwind CSS.
- [x] Configurar ESLint.
- [x] Utilizar pnpm.
- [x] Criar estrutura de diretórios.
- [x] Criar documentação.
- [x] Validar execução local.
- [x] Validar build inicial.

Critério de conclusão:

Projeto executando localmente, documentação criada e build funcional.

## 4. Fase 2 — Design system e estrutura global

Objetivo:

Implementar a base visual.

Tarefas:

- [x] Configurar fontes.
- [x] Configurar cores globais.
- [x] Definir tokens de design.
- [x] Configurar layout principal.
- [x] Implementar header.
- [x] Implementar navegação mobile.
- [x] Implementar footer.
- [x] Configurar identidade visual global.

Critério de conclusão:

Layout global consistente e responsivo.

Registro da Fase 2:

- Tokens centralizados em `src/app/globals.css` (`@theme` do Tailwind 4): cores, fontes, escala tipográfica, container de 1200px (`container-site`) e espaçamento de seções (`section-y`).
- Fontes Barlow Condensed (títulos) e Inter (textos) via `next/font/google`.
- Contraste: botões laranja e WhatsApp usam texto azul-marinho (ver DESIGN_SYSTEM §8.1).
- `lucide-react` instalado (aprovado).
- `src/lib/whatsapp.ts` criado antecipadamente com o número e as mensagens documentadas, porque header e footer já usam links do WhatsApp. As demais tarefas de WhatsApp continuam na Fase 4.
- `src/app/page.tsx` contém placeholders temporários das seções, só para validar a navegação. Eles serão substituídos na Fase 3.
- Pendências: link de "Política de privacidade" omitido até haver texto aprovado; redes sociais não confirmadas.

## 5. Fase 3 — Apresentação comercial

Objetivo:

Implementar as seções de apresentação da empresa.

Tarefas:

- [ ] Implementar Hero.
- [ ] Implementar seção de diferenciais.
- [ ] Implementar seção de categorias.
- [ ] Criar dados tipados das categorias.
- [ ] Implementar seção Sobre.
- [ ] Integrar imagens e materiais da marca.
- [ ] Implementar navegação por âncoras.

Critério de conclusão:

Visitante consegue conhecer a empresa e visualizar todas as categorias.

## 6. Fase 4 — Conversão comercial

Objetivo:

Implementar os canais de contato.

Tarefas:

- [ ] Centralizar número do WhatsApp.
- [ ] Implementar links dinâmicos de WhatsApp.
- [ ] Implementar botão flutuante.
- [ ] Implementar formulário.
- [ ] Implementar seleção de categoria.
- [ ] Implementar validação frontend.
- [ ] Implementar validação backend.
- [ ] Escolher serviço de envio de e-mail.
- [ ] Implementar integração de e-mail.
- [ ] Configurar proteção contra spam.
- [ ] Implementar feedback de sucesso e erro.
- [ ] Configurar destino comercial.

Critério de conclusão:

WhatsApp funcional e formulário capaz de enviar solicitações reais.

## 7. Fase 5 — SEO e otimização

Objetivo:

Preparar o site para publicação.

Tarefas:

- [ ] Configurar metadata.
- [ ] Configurar Open Graph.
- [ ] Criar favicon.
- [ ] Configurar sitemap.
- [ ] Configurar robots.txt.
- [ ] Otimizar imagens.
- [ ] Revisar acessibilidade.
- [ ] Revisar responsividade.
- [ ] Executar Lighthouse.
- [ ] Corrigir problemas encontrados.

Critério de conclusão:

Site otimizado e preparado para publicação.

## 8. Fase 6 — Publicação

Objetivo:

Disponibilizar o site no domínio oficial.

Tarefas:

- [ ] Definir hospedagem compatível.
- [ ] Configurar ambiente de produção.
- [ ] Configurar variáveis de ambiente.
- [ ] Configurar domínio.
- [ ] Configurar HTTPS.
- [ ] Validar formulário em produção.
- [ ] Validar WhatsApp.
- [ ] Validar SEO.
- [ ] Publicar aplicação.

Critério de conclusão:

Site disponível em https://www.vendmaz.com.br.

## 9. Evoluções futuras

As seguintes funcionalidades poderão ser consideradas em versões futuras:

### Catálogo

- Cadastro dinâmico de produtos.
- Categorias individuais.
- Pesquisa.
- Filtros.
- Detalhes de produtos.

### Administração

- Login administrativo.
- Painel de controle.
- Gestão de categorias.
- Gestão de produtos.
- Upload de imagens.

### Gestão comercial

- Cadastro de clientes.
- Controle de estoque.
- Gestão de pedidos.
- Histórico de solicitações.
- Integrações comerciais.

### E-commerce

- Carrinho.
- Checkout.
- Pagamentos.
- Pedidos.
- Integração logística.

Nenhuma dessas funcionalidades pertence à versão inicial.

## 10. Regras de execução

- Trabalhar uma fase por vez.
- Não avançar sem validar a etapa atual.
- Não implementar funcionalidades futuras sem solicitação.
- Atualizar o status das tarefas conforme forem concluídas.
- Registrar decisões arquiteturais relevantes.
- Manter a documentação sincronizada com o código.
