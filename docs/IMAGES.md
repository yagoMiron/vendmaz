# VENDMAZ — Images

## 1. Objetivo

Este documento lista todas as imagens utilizadas pelo site, onde cada arquivo deve ficar e quais requisitos ele precisa atender.

Ele é permanente: depois que as imagens forem adicionadas, continua servindo como documentação de referência para substituições futuras.

### Como usar este documento

- `[ ]` imagem pendente.
- `[x]` imagem adicionada e conferida no site.
- Ao adicionar uma imagem, marque o item e mantenha o restante do texto.
- Sempre que o desenvolvimento precisar de uma nova imagem, ela será incluída aqui como pendente.

## 2. Regras gerais

Valem para todas as imagens, salvo indicação diferente no item.

- **Formato de entrega:** `.jpg` para fotografias e `.png` para imagens com transparência. Não é preciso converter para WebP ou AVIF: o Next.js (`next/image`) gera esses formatos automaticamente.
- **Nome do arquivo:** exatamente o informado no item (minúsculas, sem acentos, palavras separadas por hífen). O código referencia esse nome.
- **Resolução:** respeitar a mínima. A recomendada garante nitidez em telas de alta densidade (Retina).
- **Peso:** idealmente abaixo de 500 KB por foto, exportada com qualidade entre 80% e 85%.
- **Proporção:** exportar já na proporção indicada. O site recorta automaticamente (`object-cover`), mas uma proporção diferente pode cortar partes importantes.
- **Conteúdo:**
  - sem marcas d'água;
  - sem textos sobrepostos;
  - sem logotipos de terceiros em destaque;
  - pessoas, se houver, sem rosto identificável (ou com autorização de uso de imagem).
- **Licença:** usar apenas fotos próprias da VENDMAZ, imagens com licença comercial livre (ex.: Unsplash, Pexels) ou imagens geradas com direito de uso. Registrar a origem no item, no campo "Origem".
- **Tratamento:** cores naturais, boa iluminação e sem filtros fortes. Todas as fotos de um mesmo grupo (ex.: categorias) devem parecer uma série: mesma luz, mesmo enquadramento e mesmo tipo de fundo.

## 3. Identidade visual

Arquivos oficiais já existentes em `public/images/brand/`. Detalhes de uso em `DESIGN_SYSTEM.md` §15.

- [x] `public/images/brand/logo-nome.svg`: monograma VM laranja e preto com "VENDMAZ" abaixo, para fundos claros. Vetor (SVG).
- [x] `public/images/brand/logo-branco.svg`: o mesmo, todo branco, para fundos escuros (sem uso na página por enquanto).
- [x] `public/images/brand/vm.svg`: apenas o monograma VM, laranja e preto.
- [x] `public/images/brand/vm-branco.svg`: apenas o VM branco. Usado como marca d'água de baixa opacidade (`ui/vm-watermark.tsx`).
- [x] `public/images/brand/vm-preto.svg`: apenas o VM preto (sem uso na página por enquanto).
- [x] `public/images/brand/logo-header.png`: logotipo horizontal com "Comércio e Representações" e o "M" preto, 528 × 108 px. Usado nos dados estruturados (JSON-LD) e em fundos claros.
- [x] `public/images/brand/logo-footer.png`: o mesmo com o "M" branco, para fundos escuros. É o logotipo do header e do rodapé (o SVG com o texto não ficou fiel ao traçar o bitmap).
- [x] `public/images/brand/logo-square.png`: versão quadrada. 250 × 250 px, PNG transparente.
- [x] `src/app/favicon.ico`: favicon atual (48 × 48 px).

### Melhorias desejáveis (opcionais)

- [x] Versões SVG dos logotipos: entregues em 11/12/2026 (ver acima).

## 4. Hero

Seção de abertura da página (`src/components/sections/hero.tsx`). Desde 09/12/2026 o Hero é um **carrossel de 3 imagens** (`hero-1.jpg` a `hero-3.jpg`), configurado em `src/data/hero-slides.ts`. Para trocar a quantidade de slides, editar esse arquivo.

Decisão de 09/12/2026: as fotos da loja antiga **não** serão usadas, e a empresa atende somente CNPJ. Usar fotografias de banco de imagens (stock). Hoje o arquivo é uma cópia provisória de uma foto de categoria.

- [x] `public/images/hero/hero-1.jpg`
  - **Situação:** definitiva (slide 1 de 3), stock de uso livre, 2000 × 1375 px. Para trocar, manter o nome do arquivo.
  - **Descrição:** ambiente profissional que represente o público B2B: obra, canteiro com equipamentos, oficina ou depósito industrial organizado, com ferramentas e materiais. Sem logotipos de terceiros legíveis e sem pessoas identificáveis.
  - **Orientação:** paisagem (retangular horizontal).
  - **Proporção:** 16:11 (ou 4:3; o site recorta automaticamente).
  - **Resolução mínima:** 1600 × 1100 px.
  - **Resolução recomendada:** 2000 × 1375 px.
  - **Fundo:** foto completa, sem transparência.
  - **Edição:**
    - o canto **superior esquerdo** recebe um corte diagonal que remove cerca de 14% da largura no topo, chegando a zero na base;
    - não posicionar elementos importantes nessa área;
    - deixar o assunto principal no centro ou à direita;
    - alinhar o tratamento de cor com as fotos das categorias.
  - **Origem:** _a preencher_.

- [x] `public/images/hero/hero-2.jpg`
  - **Situação:** definitiva (slide 2 de 3), stock de uso livre, 2000 × 1375 px. Para trocar, manter o nome do arquivo.
  - **Descrição:** ambiente profissional que represente o público B2B: obra, canteiro com equipamentos, oficina ou depósito industrial organizado, com ferramentas e materiais. Sem logotipos de terceiros legíveis e sem pessoas identificáveis.
  - **Orientação:** paisagem (retangular horizontal).
  - **Proporção:** 16:11 (ou 4:3; o site recorta automaticamente).
  - **Resolução mínima:** 1600 × 1100 px.
  - **Resolução recomendada:** 2000 × 1375 px.
  - **Fundo:** foto completa, sem transparência.
  - **Edição:**
    - o canto **superior esquerdo** recebe um corte diagonal que remove cerca de 14% da largura no topo, chegando a zero na base;
    - não posicionar elementos importantes nessa área;
    - deixar o assunto principal no centro ou à direita;
    - alinhar o tratamento de cor com as fotos das categorias.
  - **Origem:** _a preencher_.

- [x] `public/images/hero/hero-3.jpg`
  - **Situação:** definitiva (slide 3 de 3), stock de uso livre, 2000 × 1375 px. Para trocar, manter o nome do arquivo.
  - **Descrição:** ambiente profissional que represente o público B2B: obra, canteiro com equipamentos, oficina ou depósito industrial organizado, com ferramentas e materiais. Sem logotipos de terceiros legíveis e sem pessoas identificáveis.
  - **Orientação:** paisagem (retangular horizontal).
  - **Proporção:** 16:11 (ou 4:3; o site recorta automaticamente).
  - **Resolução mínima:** 1600 × 1100 px.
  - **Resolução recomendada:** 2000 × 1375 px.
  - **Fundo:** foto completa, sem transparência.
  - **Edição:**
    - o canto **superior esquerdo** recebe um corte diagonal que remove cerca de 14% da largura no topo, chegando a zero na base;
    - não posicionar elementos importantes nessa área;
    - deixar o assunto principal no centro ou à direita;
    - alinhar o tratamento de cor com as fotos das categorias.
  - **Origem:** _a preencher_.

## 5. Sobre a VENDMAZ

Seção institucional em azul-marinho (`src/components/sections/about.tsx`).

- [x] `public/images/sections/about.jpg`
  - **Situação:** definitiva (galpão industrial, stock de uso livre, 2000 × 1375 px). Para trocar, manter o nome do arquivo.
  - **Descrição:** stock que transmita variedade e organização de materiais: prateleiras de ferragens e ferramentas, depósito de materiais, estoque de produtos industriais.
  - **Orientação:** paisagem.
  - **Proporção:** 16:11 (ou 4:3).
  - **Resolução mínima:** 1600 × 1100 px.
  - **Resolução recomendada:** 2000 × 1375 px.
  - **Fundo:** foto completa, sem transparência.
  - **Edição:**
    - o canto **inferior direito** recebe um corte diagonal que remove cerca de 14% da largura na base, chegando a zero no topo;
    - não posicionar elementos importantes nessa área;
    - a foto fica sobre fundo azul-marinho, então evitar imagens muito escuras.
  - **Origem:** _a preencher_.

## 6. Categorias de produtos

Cards da seção Produtos (`src/components/sections/categories.tsx`). As 16 fotos já foram adicionadas (stock) e estão ativas.

### Requisitos comuns às 16 imagens

- **Pasta:** `public/images/categories/`.
- **Nome:** `<slug>.jpg`, conforme a tabela abaixo.
- **Orientação:** paisagem.
- **Proporção:** 4:3.
- **Resolução mínima:** 800 × 600 px.
- **Resolução recomendada:** 1200 × 900 px.
- **Fundo:**
  - escolher um único estilo para as 16 fotos e manter em todas;
  - opção A (recomendada): fotos reais do produto em uso ou em ambiente (bancada, obra, prateleira), com luz natural;
  - opção B: produto recortado sobre fundo cinza-claro liso `#F5F6F8`, com o mesmo enquadramento em todas;
  - não usar fundo preto nem transparente.
- **Edição:**
  - deixar cerca de 10% de margem em volta do produto principal, porque o card pode recortar levemente as bordas;
  - sem textos;
  - sem marcas de terceiros legíveis em destaque (rótulos podem ser desfocados ou cortados).
- **Ativação no código:** as 16 imagens já estão ativas em `src/data/categories.ts`. Para trocar uma foto, substitua o arquivo mantendo o nome. Exemplo:

  ```ts
  image: {
    src: "/images/categories/parafusos.jpg",
    alt: "Parafusos, porcas e arruelas de aço",
  },
  ```

  Se preferir, basta adicionar os arquivos e pedir a ativação no desenvolvimento.

### Lista

| Status | Arquivo (`public/images/categories/`) | Categoria                | Descrição da imagem                                                            |
| ------ | ------------------------------------- | ------------------------ | ------------------------------------------------------------------------------ |
| [x]    | `parafusos.jpg`                       | Parafusos                | Close de parafusos sextavados, porcas e arruelas de aço.                       |
| [x]    | `maquinas-eletricas.jpg`              | Máquinas elétricas       | Furadeira, parafusadeira ou esmerilhadeira elétrica sobre bancada de trabalho. |
| [x]    | `ferramentas.jpg`                     | Ferramentas              | Jogo de chaves combinadas, alicates e martelo organizados.                     |
| [x]    | `hidraulica.jpg`                      | Hidráulica               | Conexões e tubos de PVC: joelhos, luvas, registros.                            |
| [x]    | `eletrica.jpg`                        | Elétrica                 | Rolos de cabo elétrico coloridos e disjuntores.                                |
| [x]    | `utilidades.jpg`                      | Utilidades               | Itens de uso geral: fitas, abraçadeiras, organizadores, escovas.               |
| [x]    | `epis.jpg`                            | EPIs                     | Capacete, luvas, óculos e protetor auricular reunidos.                         |
| [x]    | `selantes.jpg`                        | Selantes                 | Aplicação de silicone ou selante com pistola em uma junta.                     |
| [x]    | `abrasivos.jpg`                       | Abrasivos                | Discos de corte e desbaste e folhas de lixa.                                   |
| [x]    | `solda.jpg`                           | Solda                    | Soldagem em andamento com faíscas, ou eletrodos e máscara de solda.            |
| [x]    | `tinta.jpg`                           | Tinta                    | Rolo e bandeja de pintura com tinta; latas sem rótulo visível.                 |
| [x]    | `ferragens.jpg`                       | Ferragens                | Dobradiças, fechaduras, cadeados e puxadores.                                  |
| [x]    | `correias.jpg`                        | Correias                 | Correias em V e polias.                                                        |
| [x]    | `lonas.jpg`                           | Lonas                    | Lona dobrada ou cobrindo material em uma obra.                                 |
| [x]    | `material-para-construcao.jpg`        | Material para construção | Tijolos, blocos e sacos de cimento em obra.                                    |
| [x]    | `ferro-e-aco.jpg`                     | Ferro e aço              | Vergalhões, perfis e chapas de aço empilhados.                                 |

Origem das imagens de categorias: _a preencher_.

## 7. Parceiros (fornecedores)

Logotipos exibidos na seção "Nossos parceiros" (`src/components/sections/partners.tsx`). A seção só aparece quando existir ao menos um parceiro em `src/data/partners.ts`. A lista de fornecedores será enviada pela empresa.

- **Pasta:** `public/images/partners/`.
- **Nome:** o nome do fornecedor em minúsculas, sem acentos, com hífens (ex.: `nome-do-fornecedor.png`).
- **Formato:** SVG (preferido) ou PNG.
- **Orientação:** paisagem; logotipos muito quadrados ou verticais ficam pequenos.
- **Resolução mínima (PNG):** 400 × 160 px. Recomendada: 600 × 240 px.
- **Fundo:** **transparente**, porque o logotipo aparece sobre um cartão branco. Se o logotipo só existir com fundo colorido, enviar a versão com fundo branco.
- **Edição:**
  - recortar as margens vazias em volta do logotipo;
  - usar a versão colorida original (o site a exibe em cinza e mostra a cor ao passar o mouse);
  - usar somente logotipos que a VENDMAZ tenha autorização para exibir.
- **Ativação:** adicionar cada fornecedor em `src/data/partners.ts` (nome, caminho do logotipo e, opcionalmente, o site). O nome vira o texto alternativo da imagem.

| Status | Arquivo (`public/images/partners/`) | Fornecedor |
| ------ | ----------------------------------- | ---------- |
| [ ] | _a definir, aguardando a lista da empresa_ | |

## 8. SEO e compartilhamento (Fase 5)

- [ ] `public/images/brand/og-image.jpg`
  - **Descrição:** imagem exibida quando o link do site é compartilhado no WhatsApp, em redes sociais e no Google. Sugestão: logotipo VENDMAZ sobre fundo azul-marinho `#101F46` com uma foto de produtos ou da loja ao lado, e o texto "Comércio e Representações".
  - **Orientação:** paisagem.
  - **Proporção:** 1,91:1.
  - **Resolução exata:** 1200 × 630 px.
  - **Fundo:** sólido, sem transparência.
  - **Edição:**
    - montagem com o logotipo;
    - manter textos e logo dentro da área central de 1000 × 500 px, porque alguns aplicativos cortam as bordas.
  - **Peso:** até 300 KB.

- [ ] `src/app/icon.svg` (opcional)
  - **Descrição:** ícone do site em vetor, só o símbolo "VM", sem o texto.
  - **Proporção:** quadrada.
  - **Fundo:** transparente.
  - **Observação:** complementa o `favicon.ico` atual em navegadores modernos.

- [ ] `src/app/apple-icon.png` (opcional)
  - **Descrição:** ícone usado quando o site é salvo na tela inicial do iPhone. Símbolo "VM" centralizado.
  - **Proporção:** quadrada.
  - **Resolução exata:** 180 × 180 px.
  - **Fundo:** branco sólido, sem transparência (o iOS preenche áreas transparentes com preto).

## 9. Uso futuro (não utilizado no momento)

### Mascote

Não utilizar por enquanto (decisão de 08/12/2026). Se for aprovado no futuro:

- `public/images/mascot/mascot.png`
  - **Orientação:** retrato.
  - **Resolução mínima:** 1000 px de altura.
  - **Fundo:** transparente (PNG), recortado.
  - **Uso previsto:** seção Sobre ou composições secundárias (DESIGN_SYSTEM §9).


## Banco de imagens reserva

Fotos stock de uso livre já otimizadas e ainda **sem uso** na página, em `public/images/banco/` (1600 px no maior lado, retrato):

- `furadeira_na_bancada.jpg`: furadeira e ferramentas sobre bancada de madeira (possível fundo de seção ou categoria).
- `trator_de_obra.jpg`: carregadeira em obra (tem marca e modelo visíveis na máquina; evitar em destaque).

As originais (4000–6700 px) foram removidas do repositório para não pesar o clone; continuam nas fontes (Pexels/Unsplash/Freepik).
