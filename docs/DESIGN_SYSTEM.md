# VENDMAZ — Design System

## 1. Direção visual

A identidade visual do site deve seguir a direção:

Industrial Moderno.

O design deverá transmitir:

- Profissionalismo.
- Confiança.
- Variedade de produtos.
- Robustez.
- Organização.
- Atendimento comercial.

A interface deve combinar a identidade industrial da marca com padrões modernos de design para websites institucionais.

O resultado não deve parecer um template genérico de loja virtual.

## 2. Referências visuais

Existem duas referências principais:

### 2.1. Logotipo oficial

O logotipo VENDMAZ apresenta:

- Símbolo geométrico VM.
- Laranja como cor de identidade.
- Preto.
- Branco.
- Tipografia forte e geométrica.

O logotipo deve ser preservado.

Não redesenhar, distorcer, alterar proporções ou substituir suas cores sem autorização.

### 2.2. Material publicitário

A propaganda fornecida apresenta:

- Azul-marinho.
- Laranja.
- Elementos industriais.
- Ferramentas e materiais de construção.
- Contornos e destaques luminosos.
- Mascote ilustrado da empresa.

O azul-marinho e os elementos industriais poderão ser aproveitados no site.

Entretanto, não reproduzir literalmente a composição da propaganda.

O website deve ter aparência mais limpa, organizada e adequada à leitura em diferentes dispositivos.

## 3. Paleta de cores

### 3.1. Cores principais

| Nome         | Hexadecimal | Utilização                                     |
| ------------ | ----------- | ---------------------------------------------- |
| Brand Orange | #F36B21     | CTAs, destaques e identidade                   |
| Brand Navy   | #101F46     | Header, seções escuras e elementos estruturais |
| Black        | #171717     | Textos e contrastes                            |
| White        | #FFFFFF     | Fundos e superfícies                           |

### 3.2. Cores neutras

| Nome       | Hexadecimal | Utilização          |
| ---------- | ----------- | ------------------- |
| Background | #F5F6F8     | Fundo de seções     |
| Border     | #E5E7EB     | Bordas e divisórias |
| Text       | #252525     | Texto principal     |
| Muted      | #6B7280     | Texto secundário    |

### 3.3. Cores funcionais

| Nome     | Hexadecimal | Utilização                       |
| -------- | ----------- | -------------------------------- |
| Success  | #16834A     | Feedback positivo                |
| Error    | #DC2626     | Erros e validações               |
| WhatsApp | #25D366     | Identificação visual do WhatsApp |

As cores funcionais não devem substituir a identidade principal.

## 4. Distribuição visual

A interface deve priorizar fundos claros.

Distribuição visual de referência:

- 65% superfícies claras.
- 25% azul-marinho e elementos escuros.
- 10% laranja e elementos de destaque.

Esses valores são referências de composição, não limites rígidos.

Evitar uma página inteiramente escura.

O laranja deve ser utilizado estrategicamente para chamar atenção para ações importantes.

## 5. Tipografia

### 5.1. Títulos

Fonte:

Barlow Condensed

Características:

- Forte.
- Industrial.
- Condensada.
- Boa presença visual.

Utilização:

- Títulos principais.
- Títulos de seções.
- Destaques comerciais.

### 5.2. Textos

Fonte:

Inter

Características:

- Moderna.
- Neutra.
- Legível.
- Adequada para interfaces.

Utilização:

- Parágrafos.
- Descrições.
- Botões.
- Navegação.
- Formulários.

As fontes devem ser carregadas preferencialmente com `next/font/google`.

## 6. Hierarquia tipográfica

Referências iniciais:

| Elemento        | Desktop |
| --------------- | ------- |
| Hero heading    | 48–64px |
| Section heading | 32–40px |
| Card heading    | 18–22px |
| Body            | 16px    |
| Small text      | 13–14px |
| Buttons         | 14–16px |

Os tamanhos devem se adaptar aos dispositivos menores.

Utilizar `clamp()` ou recursos responsivos do Tailwind quando apropriado.

## 7. Layout e espaçamento

Largura máxima de conteúdo:

1200px.

O conteúdo deve ficar centralizado.

Referências:

- Espaçamento entre seções: 80–112px no desktop.
- Espaçamento entre seções: 48–72px no mobile.
- Espaçamento interno dos cards: 20–24px.
- Padding horizontal do conteúdo: adaptável ao viewport.

Utilizar uma escala consistente de espaçamento.

Evitar valores arbitrários e inconsistentes.

## 8. Componentes visuais

### 8.1. Botões

Botão primário:

- Fundo laranja (`#F36B21`; hover `#E35F17`).
- Texto azul-marinho (`#101F46`), contraste 5,3:1.
- Contraste adequado.

Decisão aprovada na Fase 2: texto branco sobre o laranja da marca tem contraste de 3,0:1, abaixo do mínimo WCAG AA (4,5:1) para o tamanho dos botões. Por isso o texto do botão primário é azul-marinho.
- Cantos moderadamente arredondados.
- Hover e focus visíveis.

Botão secundário:

- Fundo branco ou transparente.
- Texto azul-marinho.
- Borda discreta.

Botão WhatsApp:

- Verde característico do WhatsApp (`#25D366`; hover `#1EBE5A`).
- Texto azul-marinho (`#101F46`), contraste 8,1:1. Texto branco sobre esse verde teria apenas 2,0:1.
- Ícone apropriado (glifo oficial do WhatsApp, já que o Lucide não inclui ícones de marcas).
- Texto objetivo.

Os botões devem ter estados de hover, focus, active e disabled quando aplicável.

### 8.2. Cards

Os cards de categorias deverão apresentar:

- Imagem.
- Nome da categoria.
- Descrição curta.
- Ação para consultar a categoria.

Características:

- Fundo branco.
- Bordas discretas.
- Cantos moderadamente arredondados.
- Imagens proporcionais.
- Altura visual consistente.
- Hover discreto.

Evitar sombras muito fortes.

### 8.3. Header

O header deverá ser limpo e profissional.

Decisão de 09/12/2026 (substitui a preferência anterior de fundo branco): o header usa **azul-marinho** para dar mais contraste e identidade ao topo.

- Fundo azul-marinho (`#101F46`), borda inferior `white/10`.
- Logotipo horizontal com M branco (`logo-footer.png`) à esquerda.
- Navegação horizontal.
- Botão de orçamento em destaque.

Poderá utilizar comportamento sticky.

### 8.4. Seções escuras

Utilizar azul-marinho para criar contraste em seções estratégicas.

Exemplos:

- Hero, se a composição exigir.
- Sobre a empresa.
- Footer.

Não utilizar o azul-marinho como fundo de todas as seções.

## 9. Imagens e identidade gráfica

Priorizar:

- Fotografias reais de ferramentas.
- Materiais de construção.
- Equipamentos industriais.
- Ferragens.
- Produtos comercializados.

As imagens devem ter aparência profissional.

Evitar:

- Fotografias excessivamente genéricas.
- Imagens de baixa resolução.
- Marcas de terceiros em destaque sem necessidade.
- Imagens visualmente inconsistentes.
- Ilustrações que não correspondam à categoria.

Quando possível, utilizar fotografias reais fornecidas pela empresa.

### Mascote

O mascote da propaganda poderá ser utilizado em:

- Seção institucional.
- Composições secundárias.
- Elementos de comunicação.

Não utilizar o mascote em todos os componentes.

O foco principal deve permanecer nos produtos e na empresa.

## 10. Ícones

Utilizar Lucide React.

Os ícones devem manter:

- Traços consistentes.
- Tamanhos adequados.
- Aparência minimalista.
- Boa legibilidade.

Não utilizar emojis como ícones da interface.

## 11. Responsividade

Adotar abordagem mobile-first.

### Mobile

- Header compacto.
- Menu expansível.
- Hero vertical.
- Cards em uma ou duas colunas, conforme largura.
- Formulário em coluna única.
- Botões com largura adequada.
- Conteúdo sem rolagem horizontal.

### Tablet

- Grades adaptáveis.
- Espaçamentos intermediários.
- Navegação adequada à largura disponível.

### Desktop

- Conteúdo centralizado.
- Hero com composição em duas colunas quando apropriado.
- Grades de categorias com três ou quatro colunas.
- Formulário com composição visual confortável.

## 12. Animações

Utilizar animações discretas.

Permitido:

- Transições de hover.
- Pequenos efeitos de entrada.
- Transições suaves de navegação.

Evitar:

- Animações excessivas.
- Parallax desnecessário.
- Efeitos luminosos exagerados.
- Movimento constante de elementos.
- Animações que prejudiquem a performance.

Respeitar `prefers-reduced-motion`.

## 13. Acessibilidade

- Contraste adequado.
- Navegação por teclado.
- Estados de foco visíveis.
- Textos alternativos em imagens relevantes.
- Labels em formulários.
- Hierarquia semântica de headings.
- Botões com nomes acessíveis.
- Não depender exclusivamente de cores para transmitir informações.

## 14. Princípio visual principal

O website deve parecer uma extensão digital da identidade VENDMAZ.

A identidade industrial deve estar presente, mas a experiência precisa continuar limpa, moderna, comercial e fácil de utilizar.

A interface deve priorizar a apresentação dos produtos e a conversão em contatos comerciais.

## 15. Arquivos oficiais da identidade visual

Os arquivos oficiais da marca estão armazenados em:

`public/images/brand/`

### Logo para header

Arquivo:

`logo-header.png`

Caminho público:

`/images/brand/logo-header.png`

Características:

- Logotipo horizontal.
- Versão com o M preto.
- Destinado principalmente a fundos brancos e superfícies claras.

Utilização:

- Header.
- Áreas de navegação.
- Outras aplicações sobre fundos claros.

### Logo para footer

Arquivo:

`logo-footer.png`

Caminho público:

`/images/brand/logo-footer.png`

Características:

- Logotipo horizontal.
- Versão com o M branco.
- Destinado principalmente a fundos escuros.

Utilização:

- Footer.
- Seções institucionais com fundo azul-marinho.

### Logo quadrado

Arquivo:

`logo-square.png`

Caminho público:

`/images/brand/logo-square.png`

Características:

- Versão quadrada da identidade visual.
- Destinada a aplicações compactas.

Utilização potencial:

- Elementos gráficos compactos.
- Composições que exigem proporção quadrada.
- Aplicações secundárias da marca.

Avaliar a legibilidade antes de utilizar em tamanhos reduzidos.

### Favicon

Arquivo:

`src/app/favicon.ico`

O favicon atual será utilizado pelo Next.js.

Uma versão SVG poderá ser considerada futuramente.

### Regras de utilização

- Preservar os arquivos originais.
- Não distorcer proporções.
- Não aplicar alterações arbitrárias nas cores.
- Utilizar a versão adequada ao contraste do fundo.
- Preferir os arquivos oficiais em vez de recriar o logotipo com texto ou CSS.
- Não utilizar o logo quadrado como substituto automático das versões horizontais.


## 9. Padrão visual, movimento e carrossel (09/12/2026)

### 9.1. Padrão "V"

- Linhas sólidas em ziguezague (chevron, lembra o V da marca) feitas só com CSS (SVG inline em data-URI), utilitários `pattern-v-dark` e `pattern-v-light`.
- Componente `src/components/ui/pattern.tsx`, com esmaecimento por máscara nas bordas.
- Usado no Hero, Categorias (claro), Sobre, Orçamento (caixa de atendimento) e Rodapé. Opacidade baixa: o padrão é textura, não deve competir com o texto.
- Emblema V + M (`ui/brand-mark.tsx`), desenhado em SVG, aparece no canto da seção Sobre.

### 9.2. Alternância de fundos

Hero e Sobre em azul-marinho; Benefícios, Orçamento e Parceiros em cinza claro (`surface`) com cards brancos; Categorias e Contato em branco; Rodapé em azul-marinho profundo (`#0B1633`). Evitar duas seções brancas coladas.

### 9.3. Carrossel do Hero

- Mantém a moldura recortada (`ui/slanted-frame.tsx`) com a camada laranja deslocada.
- Troca automática a cada 6 s com transição suave; pausa ao passar o mouse ou focar.
- Controles: setas anterior/próxima e abas com barra de progresso. Slides inativos ficam `aria-hidden` e `inert`.
- Com `prefers-reduced-motion`, não há troca automática.

### 9.4. Animações

- Entrada escalonada do texto do Hero (`animate-rise`).
- Revelação ao rolar nos cards (`reveal`, `animation-timeline: view()`, só onde há suporte).
- Barra laranja inclinada no título das seções e hover discreto nos cards.
- Todo movimento é desativado com `prefers-reduced-motion`.

### 9.5. Logotipos e marca d'água (11/12/2026)

- Header e rodapé continuam com os PNGs horizontais (`logo-footer.png` em fundo escuro, `logo-header.png` em fundo claro), por trazerem "Comércio e Representações" e o laranja da marca. Os SVGs (`logo-nome`, `logo-branco`, `vm*`) estão em `brand/`; o texto não ficou fiel ao vetorizar.
- O V + M desenhado em CSS foi removido. `ui/vm-watermark.tsx` aplica `vm-branco.svg` com 7% de opacidade em Sobre, Orçamento (caixa de atendimento) e Rodapé, sempre com margem das bordas para o monograma aparecer inteiro.
