# VENDMAZ — Development Roadmap

## 1. Objetivo

Este documento define as etapas de desenvolvimento do site institucional VENDMAZ.

O desenvolvimento deverá acontecer de forma incremental.

Não implementar etapas futuras antecipadamente.

## 2. Status geral

Status atual:

Fases 2 a 4 implementadas e Fase 5 em andamento. Ver `docs/PENDENCIAS.md` para o que depende da empresa e do responsável pelo projeto.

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

- [x] Implementar Hero.
- [x] Implementar seção de diferenciais.
- [x] Implementar seção de categorias.
- [x] Criar dados tipados das categorias.
- [x] Implementar seção Sobre.
- [x] Integrar imagens e materiais da marca. (fotos das 16 categorias integradas; fotos da loja seguem provisórias, ver `docs/IMAGES.md`)
- [x] Implementar navegação por âncoras.

Critério de conclusão:

Visitante consegue conhecer a empresa e visualizar todas as categorias.

Registro da Fase 3:

- Seções em `src/components/sections/`: `hero`, `benefits`, `categories` e `about`.
- Componentes de UI: `section-heading`, `category-card` e `slanted-image` (foto com corte diagonal inspirado no "V" do logotipo).
- Categorias tipadas em `src/data/categories.ts`, com ícone do Lucide enquanto não houver foto.
- Fotos provisórias da loja recuperadas do histórico do Git: `public/images/hero/store-front.jpg` e `public/images/sections/store-interior.jpg`. Estão desatualizadas e devem ser substituídas por fotos atuais.
- **Pendente:** as fotos das 16 categorias. Cada item de `categories.ts` traz um comentário "Imagem desejada". Quando a foto for adicionada em `public/images/categories/` e o campo `image` for preenchido, o card passa a exibi-la automaticamente.
- Mascote: não utilizado por enquanto (decisão de 08/12/2026).
- Diferenciais e texto Sobre continuam como propostas editoriais a confirmar (CONTENT.md).
- O botão "Consultar categoria" leva até `#orcamento` e expõe `data-category`. A seleção automática no formulário fica para a Fase 4.
- Orçamento e Contato seguem como placeholders até a Fase 4.

## 6. Fase 4 — Conversão comercial

Objetivo:

Implementar os canais de contato.

Tarefas:

- [x] Centralizar número do WhatsApp.
- [x] Implementar links dinâmicos de WhatsApp.
- [x] Implementar botão flutuante.
- [x] Implementar formulário.
- [x] Implementar seleção de categoria.
- [x] Implementar validação frontend.
- [x] Implementar validação backend.
- [x] Escolher serviço de envio de e-mail. (SMTP do Google Workspace via `nodemailer`, aprovado em 09/12/2026)
- [x] Implementar integração de e-mail. (código pronto; depende da conta e das variáveis de ambiente)
- [x] Configurar proteção contra spam.
- [x] Implementar feedback de sucesso e erro.
- [ ] Configurar destino comercial. (aguardando o e-mail comercial)

Critério de conclusão:

WhatsApp funcional e formulário capaz de enviar solicitações reais.

Registro da Fase 4:

- Seções `quote` (Orçamento) e `contact` (Contato), e botão flutuante `layout/whatsapp-float`.
- Formulário em `components/forms/quote-form.tsx`, o único Client Component da seção. Tem máscara de telefone, validação ao enviar, revalidação enquanto o usuário corrige e foco no primeiro campo inválido. "Consultar categoria" nos cards pré-seleciona a categoria.
- Validação compartilhada entre cliente e servidor em `lib/contact-validation.ts`.
- API `POST /api/contact`:
  - limite de tamanho;
  - honeypot e tempo mínimo de preenchimento (3 s);
  - limite de 5 envios a cada 10 min por IP (em memória);
  - validação no servidor;
  - sem registrar dados pessoais nos logs.
- Envio isolado em `lib/email/`, usando a interface `EmailProvider`. A implementação SMTP usa `nodemailer` (substituiu a proposta inicial do Resend). Sem variáveis de ambiente, a API responde 503 e o site mostra erro com opção de enviar pelo WhatsApp: o sucesso nunca é simulado.
- Variáveis em `.env.example`: `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_HOST`, `SMTP_PORT`, `CONTACT_FROM_EMAIL` e `CONTACT_TO_EMAIL`.
- Mensagem de WhatsApp com categoria: variação da mensagem de orçamento do CONTENT.md, a validar.
- A mensagem de erro para falha no servidor é distinta da de dados inválidos (CONTENT.md tem só a segunda).
- Aviso de privacidade curto no formulário, marcado como conteúdo a confirmar até existir a política aprovada.
- Contato: "Ver localização", endereço, e-mail e horário omitidos até a confirmação.
- Testes da API executados: JSON inválido (400), validação (422), honeypot (400), envio rápido (400), sem configuração (503), limite de envios (429) e provedor inacessível (502).

## 7. Fase 5 — SEO e otimização

Objetivo:

Preparar o site para publicação.

Tarefas:

- [x] Configurar metadata.
- [x] Configurar Open Graph. (imagem `og-image.jpg` pendente em `docs/IMAGES.md`)
- [ ] Criar favicon.
- [x] Configurar sitemap.
- [x] Configurar robots.txt.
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

## 11. Registro de decisões (08–09/12/2026)

- Telefone, WhatsApp e URL do site vêm de variáveis de ambiente (`NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_SITE_URL`), lidas em `src/lib/site-config.ts`. O build falha se faltarem. Os valores são preenchidos na publicação.
- Textos sugeridos aprovados: mensagem de WhatsApp com categoria, aviso de privacidade do formulário e mensagem de erro de servidor. A empresa pode alterá-los depois.
- Categorias com fotos reais (stock), sem ícones de reserva.
- SEO: metadata, Open Graph, canonical, `robots.ts`, `sitemap.ts` e JSON-LD (`LocalBusiness`) só com nome, site, logo e telefones. Endereço, horário e redes sociais entram quando confirmados.
- 09/12/2026: fotos da loja antiga descartadas (a empresa atende somente CNPJ); Hero e Sobre usam fotos stock provisórias.
- 09/12/2026: envio de e-mail por SMTP do Google Workspace com `nodemailer`.
- 09/12/2026: endereço e link do mapa opcionais por variável de ambiente; seção "Nossos parceiros" criada (oculta até haver fornecedores).
- 09/12/2026: revisão visual (pedido do dono do projeto): header e seções-chave em azul-marinho, padrão V em CSS, emblema V+M, carrossel no Hero mantendo a moldura recortada, animações discretas. Header deixa de ser branco (desvio consciente de DESIGN_SYSTEM 8.3, agora atualizado).
- 11/12/2026: logotipos em SVG aplicados (header, rodapé); marca d'água VM substitui o emblema desenhado; arquivos de marca renomeados para minúsculas.
- 11/12/2026 (ajuste): header e rodapé voltam aos PNGs horizontais com "Comércio e Representações"; marcas d'água VM com margem das bordas.
