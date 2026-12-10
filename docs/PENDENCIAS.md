# VENDMAZ — Pendências

Lista do que depende de decisão, conteúdo ou configuração fora do código. Atualizada em 09/12/2026.

Marque `[x]` quando concluir. Itens com **Bloqueia** impedem a publicação ou uma etapa do desenvolvimento.

## 1. Para publicar o site

- [ ] **Bloqueia — Variáveis de ambiente.** Copiar `.env.example` para `.env.local` (desenvolvimento) e preencher. Em produção, definir as mesmas variáveis na hospedagem.
  - [ ] `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER` e `NEXT_PUBLIC_SITE_URL` (obrigatórias).
  - [ ] `NEXT_PUBLIC_ADDRESS` e `NEXT_PUBLIC_MAPS_URL` (opcionais; sem elas o bloco de endereço não aparece).
- [ ] **Bloqueia — E-mail do formulário (Google Workspace).**
  - [ ] Escolher a conta que **envia** (`SMTP_USER`). Sugestão: uma conta dedicada ao site, como `site@...`.
  - [ ] Ativar a verificação em duas etapas nessa conta e gerar uma **senha de app** (Conta Google > Segurança > Senhas de app) para `SMTP_PASSWORD`.
  - [ ] Se a opção "Senhas de app" não aparecer, o administrador do Workspace precisa liberá-la.
  - [ ] Definir o vendedor que **recebe** as solicitações (`CONTACT_TO_EMAIL`).
  - [ ] Fazer um envio de teste real pelo formulário.
- [ ] **Bloqueia — Hospedagem** compatível com Next.js e com rotas de API (Fase 6), domínio e HTTPS.

## 2. Imagens (detalhes em `docs/IMAGES.md`)

- [ ] `public/images/hero/hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`: fotos stock do carrossel do Hero (hoje são cópias provisórias).
- [ ] `public/images/sections/about.jpg`: foto stock da seção Sobre (hoje provisória).
- [ ] `public/images/brand/og-image.jpg`: imagem de compartilhamento, 1200 × 630 px (o logo + fundo azul-marinho).
- [ ] Logos dos fornecedores em `public/images/partners/` (depende da lista do dono).
- [ ] Opcionais: logos em SVG, `src/app/icon.svg` e `src/app/apple-icon.png`.
- [ ] Registrar a origem e a licença das imagens stock em `docs/IMAGES.md` (campo "Origem").

## 3. Parceiros (fornecedores)

- [ ] Receber a lista de fornecedores com o dono.
- [ ] Confirmar com a empresa que pode exibir cada logotipo.
- [ ] Salvar os logotipos e avisar o desenvolvimento, ou preencher `src/data/partners.ts` seguindo o exemplo do arquivo.
- [ ] Aprovar o título "Nossos parceiros" e a posição da seção (após as categorias).

## 4. Decisões sobre o público (empresa atende somente CNPJ)

A empresa atende só pessoa jurídica, mas alguns textos e o formulário foram escritos antes dessa informação. **Decidir antes de eu alterar:**

- [ ] `docs/PROJECT.md` lista "Consumidores que procuram materiais de construção e ferragens" como público. Remover?
- [ ] O site deve informar que o atendimento é **exclusivo para empresas (CNPJ)**? Se sim, em quais pontos (Hero, formulário, Sobre) e com qual redação aprovada pelo dono? Não vou inventar esse texto.
- [ ] No formulário, o campo "Empresa" é opcional. Para atender só CNPJ, ele deveria ser **obrigatório**? Incluir também um campo **CNPJ** (com validação)?
- [ ] Os diferenciais e o texto institucional (provisórios) mencionam "clientes" em geral; revisar com o dono.

## 5. Conteúdo a confirmar com a empresa

- [ ] Descrições das 16 categorias (CONTENT.md §5).
- [ ] Os 4 diferenciais (CONTENT.md §4).
- [ ] Texto institucional da seção Sobre e do rodapé (CONTENT.md §6).
- [ ] Horário de funcionamento e e-mail comercial público (se for exibido).
- [ ] Redes sociais (se existirem).
- [ ] **Política de privacidade** (LGPD): texto aprovado e onde publicar. O link foi omitido do rodapé até existir.
- [ ] Textos aprovados provisoriamente (podem mudar depois): mensagem de WhatsApp por categoria, aviso do formulário e mensagem de erro do servidor.

## 6. Revisões que dependem de ferramentas fora do ambiente de desenvolvimento

- [ ] Rodar `pnpm build` no seu computador (aqui o build foi validado com fontes locais, porque o Google Fonts é bloqueado no ambiente).
- [ ] Rodar o Lighthouse (Chrome DevTools) e me enviar o relatório para correções.
- [ ] Testar o site em um celular real e no WhatsApp (conferir o link com a mensagem).
- [ ] Fazer o merge da `develop` na `main` com o comando combinado.
