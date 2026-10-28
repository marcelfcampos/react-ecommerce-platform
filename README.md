# React Ecommerce Platform

Plataforma de e-commerce desenvolvida com React, Vite e JavaScript, como parte do Projeto Avaliativo do Módulo 2 do curso de Desenvolvimento Front-End React — LAB365.

## Sobre o Projeto

O **React Ecommerce Platform** é uma aplicação web de comércio eletrônico que tem como objetivo oferecer uma experiência de compra simples, intuitiva e responsiva.

O projeto evolui uma aplicação inicial de checkout para uma plataforma de e-commerce, incorporando catálogo dinâmico de produtos, busca, visualização de detalhes, gerenciamento de carrinho e fluxo de pagamento simulado.

A aplicação utiliza recursos do React para organização dos componentes, gerenciamento de estados, navegação e integração com uma API simulada.

## Objetivos

- Desenvolver uma aplicação de e-commerce utilizando React.
- Implementar gerenciamento global de estado com Context API.
- Consumir dados de produtos por meio de uma API simulada.
- Desenvolver navegação com React Router.
- Implementar formulários com validação.
- Aplicar boas práticas de componentização, organização e reutilização de código.
- Desenvolver uma interface responsiva e acessível.
- Implementar testes automatizados para regras de negócio.

## Tecnologias Utilizadas e Finalidade

- React: Construção da interface
- Vite: Ambiente de desenvolvimento e build
- JavaScript: Lógica da aplicação
- React Router DOM: Navegação e gerenciamento de rotas
- React Hook Form: Gerenciamento de formulários
- Zod: Validação de dados
- Context API: Gerenciamento global do carrinho
- JSON Server: Simulação de API REST
- CSS: Estilização e responsividade
- Vitest: Testes automatizados

## Funcionalidades previstas

### Catálogo de produtos

- Catálogo de produtos
- Listagem dinâmica de produtos.
- Carregamento de dados por API.
- Busca de produtos por nome.
- Exibição de categorias e preços.
- Visualização individual dos produtos.

### Carrinho de compras

- Adição de produtos.
- Atualização de quantidades.
- Remoção de produtos.
- Cálculo automático de subtotais e total.
- Gerenciamento global dos itens com Context API.

### Pagamento

- Formulário de pagamento.
- Validação dos dados com React Hook Form e Zod.
- Simulação de processamento.
- Exibição de resultados de aprovação ou recusa.
- Proteção da rota de pagamento.

### Interface e navegação

- Cabeçalho e rodapé compartilhados.
- Navegação entre as páginas.
- Página de erro 404.
- Layout responsivo para diferentes dispositivos.

As funcionalidades serão implementadas e validadas progressivamente durante o desenvolvimento.

## Estrutura do Projeto

```
checkout-react-develop/
│
├── public/
│   └── img/
│       ├── teclado.avif
│       ├── mouse.avif
│       ├── headset-aw.avif
│       ├── monitor.avif
│       ├── webcam.avif
│       ├── caixa-som.avif
│       ├── ssd.png
│       ├── notebook.avif
│       ├── microfone-usb.avif
│       ├── mouse-pad.png
│       ├── suporte-monitor.avif
│       └── hub-usb.avif
│
├── src/
│   │
│   ├── assets/
│   │   ├── img/
│   │   │   └── logo.svg
│   │   │
│   │   └── styles/
│   │       └── index.css
│   │
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx
│   │   ├── ProdutoCard.jsx
│   │   ├── ItemCarrinho.jsx
│   │   └── ResumoCompra.jsx
│   │
│   ├── context/
│   │   └── CarrinhoContext.jsx
│   │
│   ├── hooks/
│   │   └── usePagamento.js
│   │
│   ├── pages/
│   │   ├── Produtos.jsx
│   │   ├── ProdutoDetalhes.jsx
│   │   ├── Carrinho.jsx
│   │   ├── Pagamento.jsx
│   │   ├── Sucesso.jsx
│   │   ├── Falha.jsx
│   │   └── NotFound.jsx
│   │
│   ├── services/
│   │   └── produtosService.js
│   │
│   ├── utils/
│   │   ├── filtrarProdutos.js
│   │   ├── pagamento.js
│   │   └── __tests__/
│   │       ├── filtrarProdutos.test.js
│   │       └── pagamento.test.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── db.json
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

A estrutura acima representa a organização planejada para a evolução da aplicação.

## Como executar o projeto

### Pré-requisitos

```bash
- Node.js
- npm
```

## Instalação

Clone o repositório:

```bash
git clone https://github.com/marcelfcampos/react-ecommerce-platform.git
```

Entre na pasta:

```bash
cd react-ecommerce-platform
```

Instale as dependências:

```bash
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Inicie o ambiente de desenvolvimento:

### Compilação

Para gerar a versão de produção:

```bash
npm run build
```

## Organização do desenvolvimento

O projeto utiliza Git e GitHub para controle de versão e organização das atividades

### Branches principais:

- main: versão estável do projeto.
- develop: integração das funcionalidades em desenvolvimento.
- feature/\*: branches destinadas à implementação de funcionalidades específicas.

Os commits seguem mensagens descritivas, identificando as alterações realizadas.

## Testes

Serão implementados testes automatizados para validar as principais regras de negócio, incluindo funções relacionadas ao carrinho, produtos e processamento de pagamentos.

## Melhorias futuras

- Persistência dos dados do carrinho.
- Filtros por categoria.
- Ordenação de produtos.
- Aprimoramentos de acessibilidade.
- Melhorias na experiência de navegação.

## Interface

[![checkout-react - Interface checkout Front-End](src/assets/img/preview.png)](https://checkout-react-six.vercel.app/)

## Demonstração: Projeto checkout-react

🔗 [Vercel (Deploy)](https://checkout-react-six.vercel.app/)

---

## Links do Projeto

- 🔗 [Vercel (Deploy)](https://checkout-react-six.vercel.app/)
- 🔗 [Repositório GitHub](https://github.com/marcelfcampos/react-ecommerce-platform)
- 🔗 [Trello (Kanban)](https://trello.com/invite/b/6aa718343ab60e9456f4273c/ATTI678e0daff6f5cbc5bb6c442bfee95c0705FA46B6/checkout-react)

## Redes Sociais

- 🔗 [LinkedIn](https://www.linkedin.com/in/marcelfcampos/)
- 🔗 [Instagram](https://www.instagram.com/arqmarcelcampos/)
- 🔗 [GitHub](https://github.com/marcelfcampos)

## Autor

**Marcel Ferreira Campos**

Formado em Arquitetura e Urbanismo, trago para a área de tecnologia a combinação entre pensamento criativo e estruturado, aplicando conceitos de design, usabilidade e lógica construtiva ao desenvolvimento de interfaces digitais.
