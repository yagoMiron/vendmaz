# VENDMAZ — Architecture & Technical Decisions

## 1. Stack tecnológica

### Framework

Next.js com App Router.

### Linguagem

TypeScript.

### Interface

React.

### Estilização

Tailwind CSS.

### Linter

ESLint.

### Gerenciador de pacotes

pnpm.

### Ícones

Lucide React.

### Componentes

shadcn/ui poderá ser utilizado quando houver necessidade de componentes reutilizáveis que justifiquem sua adoção.

Não instalar componentes ou dependências desnecessárias.

### Fontes

- Barlow Condensed.
- Inter.

Utilizar preferencialmente `next/font/google`.

## 2. Estrutura da aplicação

Utilizar App Router e manter o código dentro de `src/`.

Estrutura proposta:

```text
src/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── layout/
│   │   ├── header.tsx
│   │   └── footer.tsx
│   │
│   ├── sections/
│   │   ├── hero.tsx
│   │   ├── benefits.tsx
│   │   ├── categories.tsx
│   │   ├── about.tsx
│   │   └── contact.tsx
│   │
│   └── ui/
│
├── data/
│   ├── categories.ts
│   └── company.ts
│
├── lib/
│   ├── whatsapp.ts
│   └── utils.ts
│
└── types/
    └── contact.ts

public/
└── images/
    ├── brand/
    ├── hero/
    ├── categories/
    └── mascot/
```

A estrutura poderá ser ajustada conforme a implementação, sem criar abstrações desnecessárias.

## 3. Organização arquitetural

### App

Responsável por:

- Rotas.
- Layout global.
- Página principal.
- Route Handlers.

### Components

Responsável pelos componentes visuais reutilizáveis e pelas seções da landing page.

### Data

Responsável pelas informações estáticas da empresa e categorias.

Não utilizar banco de dados para informações que podem ser mantidas estaticamente nesta fase.

### Lib

Responsável por funções utilitárias e integrações compartilhadas.

### Types

Responsável pelos tipos e interfaces reutilizáveis.

## 4. Página principal

A rota `/` deverá ser composta pelas seguintes seções:

1. Header.
2. Hero.
3. Diferenciais.
4. Categorias.
5. Sobre.
6. Orçamento.
7. Contato.
8. Footer.

Cada seção deverá ser implementada como um componente independente.

O arquivo `page.tsx` deverá ter responsabilidade de composição, evitando concentrar toda a interface em um único arquivo.

## 5. Server Components e Client Components

Priorizar React Server Components.

Utilizar Client Components somente quando necessário.

Exemplos de funcionalidades que podem exigir Client Components:

- Menu mobile interativo.
- Formulário com estado e feedback.
- Seleção de categoria.
- Botões com comportamento interativo específico.

Não adicionar `"use client"` indiscriminadamente.

## 6. Dados estáticos

As categorias deverão ser armazenadas em uma estrutura tipada.

Cada categoria poderá possuir:

- ID.
- Nome.
- Slug.
- Descrição.
- Caminho da imagem.

Exemplo conceitual:

```ts
interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}
```

Os dados deverão ser centralizados em `src/data/categories.ts`.

Evitar repetir informações manualmente em vários componentes.

## 7. WhatsApp e dados de contato

Centralizar o número comercial e a construção dos links em `src/lib/whatsapp.ts`.

Número: definido pela variável `NEXT_PUBLIC_WHATSAPP_NUMBER`.

Permitir a geração de mensagens personalizadas.

Exemplos:

- Mensagem genérica de contato.
- Mensagem para solicitação de orçamento.
- Mensagem contendo uma categoria selecionada.

Utilizar links oficiais no formato `https://wa.me/`.

Codificar corretamente as mensagens utilizadas na URL.

## 8. Formulário e integração de e-mail

O formulário será implementado na interface e processado pelo backend.

Endpoint previsto:

POST /api/contact

Responsabilidades:

1. Receber os dados.
2. Validar as informações no servidor.
3. Aplicar proteção contra spam.
4. Encaminhar a solicitação para o e-mail comercial.
5. Retornar um resultado apropriado.

O serviço de envio de e-mail ainda não foi escolhido.

A implementação deverá manter a integração isolada para permitir a substituição do provedor futuramente.

Não colocar credenciais ou chaves privadas no código frontend.

Utilizar variáveis de ambiente para informações sensíveis.

Não simular envio bem-sucedido quando a integração não estiver configurada.

### Implementação atual

- Rota: `src/app/api/contact/route.ts`.
- Validação compartilhada (cliente e servidor): `src/lib/contact-validation.ts`.
- Provedor de e-mail: interface `EmailProvider` em `src/lib/email/types.ts`, com a implementação SMTP em `src/lib/email/smtp.ts` usando `nodemailer` (dependência aprovada em 09/12/2026). Pensada para o Google Workspace (`smtp.gmail.com`, porta 465, "senha de app"). Para trocar de provedor, crie outra implementação e selecione-a em `src/lib/email/index.ts`.
- Modelo do e-mail: `src/lib/email/quote-template.ts`. Os dados do visitante são escapados no HTML. O visitante, quando informa e-mail, vira o "responder para".
- Variáveis de ambiente, documentadas em `.env.example`:
  - `SMTP_USER` e `SMTP_PASSWORD`: conta e senha de app;
  - `SMTP_HOST` e `SMTP_PORT`: opcionais;
  - `CONTACT_FROM_EMAIL`: opcional, padrão `SMTP_USER`;
  - `CONTACT_TO_EMAIL`: e-mail do vendedor responsável.
- Antispam: honeypot, tempo mínimo de preenchimento e limite por IP em memória. Se a hospedagem for serverless e houver abuso, avaliar um limitador persistente ou CAPTCHA (exigiria aprovação).

## 9. Banco de dados

Não utilizar banco de dados nesta versão.

As informações comerciais e categorias serão estáticas.

Não instalar:

- PostgreSQL.
- TypeORM.
- Prisma.
- Sistemas de autenticação.
- Ferramentas de gerenciamento de estoque.

Uma futura implementação de catálogo dinâmico poderá introduzir PostgreSQL e TypeORM, caso essa necessidade seja aprovada.

## 10. SEO

Implementar:

- Metadata global.
- Title.
- Description.
- Open Graph.
- Favicon.
- Sitemap.
- Robots.txt.
- Estrutura semântica.
- Dados estruturados apropriados para a empresa, após confirmação dos dados.

Não inventar endereço ou informações comerciais para preenchimento de metadados.

## 11. Performance

Priorizar:

- Renderização estática quando possível.
- Otimização com `next/image`.
- Formatos WebP ou AVIF quando adequados.
- Lazy loading para imagens fora da área inicial.
- Dimensões explícitas de imagens.
- Componentes leves.
- Poucas dependências.
- Evitar JavaScript desnecessário.

## 12. Segurança

- Validar dados no servidor.
- Proteger credenciais.
- Não confiar exclusivamente na validação frontend.
- Evitar exposição de dados sensíveis.
- Implementar proteção contra spam.
- Não registrar informações pessoais desnecessariamente.

## 13. Configuração e dependências

Utilizar pnpm.

Manter as dependências enxutas.

Antes de adicionar qualquer biblioteca, justificar sua necessidade e solicitar aprovação.

Não substituir o gerenciador de pacotes.

## 14. Evolução futura

A arquitetura deve permitir futuras funcionalidades sem implementá-las agora.

Possíveis evoluções:

- Catálogo dinâmico.
- Banco de dados PostgreSQL.
- TypeORM.
- Autenticação.
- Painel administrativo.
- Gestão de produtos.
- Estoque.
- Pedidos.
- E-commerce.

Não antecipar essas camadas na versão inicial.

## 15. Organização de imagens e assets

Todos os arquivos visuais próprios da aplicação devem ficar em `public/`.

As imagens devem ser organizadas por finalidade.

Estrutura:

```text
public/
└── images/
    ├── brand/
    │   ├── logo-nome.svg
    │   ├── logo-branco.svg
    │   ├── vm.svg
    │   ├── vm-branco.svg
    │   ├── vm-preto.svg
    │   ├── logo-header.png
    │   ├── logo-footer.png
    │   └── logo-square.png
    │
    ├── hero/
    ├── categories/
    └── sections/
```

Responsabilidade dos diretórios:

- `brand/`: logotipos e identidade visual.
- `hero/`: imagens utilizadas na apresentação principal.
- `categories/`: imagens representativas das categorias comerciais.
- `sections/`: imagens utilizadas em seções institucionais.

Não adicionar imagens sem necessidade identificada.

Imagens externas devem ter sua origem e licença de utilização verificadas antes de serem incorporadas ao projeto.

Os caminhos públicos devem ser referenciados a partir da raiz:

Exemplo:

`/images/brand/logo-header.png`

Para imagens da interface, utilizar preferencialmente `next/image`.

Não utilizar o prefixo `public/` nos caminhos informados aos componentes.

## 16. Variáveis de ambiente e dados de contato

Telefone, WhatsApp, URL do site, endereço e link do mapa não ficam no código. São lidos em `src/lib/site-config.ts` a partir de `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ADDRESS` e `NEXT_PUBLIC_MAPS_URL`.

- As três primeiras são obrigatórias: o build falha se faltarem, para não publicar dados inventados.
- Endereço e mapa são opcionais: sem eles, o bloco de endereço não aparece.
- Valores `NEXT_PUBLIC_*` são embutidos no build; alterar exige novo build.
- Ver `.env.example`.

## 17. Parceiros

A seção de parceiros lê `src/data/partners.ts` e só é exibida quando a lista tem itens. Logotipos em `public/images/partners/` (ver `docs/IMAGES.md`).
