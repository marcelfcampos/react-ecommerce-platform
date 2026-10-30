# React Ecommerce Platform

Plataforma de e-commerce desenvolvida com React, JavaScript e Vite, como parte do Projeto Avaliativo do Módulo 2 do curso de Desenvolvimento Front-End React — LAB365.

## Sobre o Projeto

O **React Ecommerce Platform** é uma aplicação web de comércio eletrônico desenvolvida para oferecer uma experiência de compra simples, intuitiva e responsiva.

O projeto contempla um catálogo dinâmico de produtos, busca, visualização de detalhes, gerenciamento de carrinho e fluxo de pagamento simulado.

A aplicação utiliza React para construção da interface, Context API para gerenciamento global do carrinho, React Router DOM para navegação e JSON Server para disponibilização dos dados por meio de uma API REST simulada.

## Objetivos

- Desenvolver uma aplicação de e-commerce utilizando React.
- Consumir dados de produtos por meio de uma API simulada.
- Implementar gerenciamento global de estado com Context API.
- Desenvolver navegação com React Router DOM.
- Implementar formulários com validação.
- Aplicar boas práticas de componentização e reutilização de código.
- Desenvolver uma interface responsiva.
- Implementar testes automatizados para regras de negócio.

## Tecnologias Utilizadas e Finalidade

- React 19: Construção da interface
- JavaScript: Lógica da aplicação
- Vite: Ambiente de desenvolvimento e build
- React Router DOM: Navegação e gerenciamento de rotas
- Context API: Gerenciamento global do carrinho
- React Hook Form: Gerenciamento de formulários
- Zod: Validação de dados

- JSON Server: Simulação de API REST
- CSS: Estilização e responsividade
- PropTypes: Validação de propriedades dos componentes
- Vitest: Testes automatizados

## Funcionalidades Implementadas

### Catálogo de produtos

- Listagem dinâmica de produtos por meio da API.
- Exibição de nome, descrição, categoria, preço e imagem.
- Busca de produtos pelo nome.
- Busca sem distinção entre letras maiúsculas e minúsculas.
- Visualização individual dos produtos.
- Tratamento de carregamento, erros e resultados não encontrados.
- Identificação de produtos sem estoque.

### Carrinho de compras

- Adição de produtos ao carrinho.
- Incremento automático da quantidade de produtos já adicionados.
- Controle de quantidade respeitando o estoque disponível.
- Atualização e remoção de itens.
- Cálculo automático de subtotais e valor total.
- Exibição da quantidade de itens no cabeçalho.
- Gerenciamento global dos dados por meio da Context API.

### Pagamento

- Formulário com validação utilizando React Hook Form e Zod.
- Validação do nome do titular.
- Validação do número do cartão com 16 dígitos.
- Validação da validade do cartão.
- Validação do código de segurança (CVV).
- Exibição do valor total da compra.
- Simulação do processamento do pagamento.
- Página de confirmação para pagamentos aprovados.
- Página de recusa para pagamentos não aprovados.
- Proteção da rota de pagamento quando o carrinho está vazio.

**Observação:** o pagamento é simulado para fins acadêmicos. Não existe integração com operadoras ou gateways financeiros.

Na simulação, cartões com 16 dígitos idênticos são recusados, exibindo a mensagem "tentativa de golpe". Os demais números de cartão que passam pela validação do formulário são aprovados pela regra simulada.

### Interface e navegação

- Cabeçalho e rodapé compartilhados.
- Navegação entre as páginas.
- Página de erro 404 para rotas inexistentes.
- Layout responsivo para diferentes dispositivos.
- Interface organizada e adaptável a celulares, tablets e desktops.

## Estrutura do Projeto

```
react-ecommerce-platform/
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
│   ├── assets/
│   │   ├── img/
│   │   │   ├── logo.svg
│   │   │   └── preview.png
│   │   └── styles/
│   │       └── index.css
│   │
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── ItemCarrinho.jsx
│   │   ├── Layout.jsx
│   │   ├── ProdutoCard.jsx
│   │   └── ResumoCompra.jsx
│   │
│   ├── context/
│   │   └── CarrinhoContext.jsx
│   │
│   ├── data/
│   │   └── produtos.js
│   │
│   ├── hooks/
│   │   └── usePagamento.js
│   │
│   ├── pages/
│   │   ├── Carrinho.jsx
│   │   ├── Falha.jsx
│   │   ├── NotFound.jsx
│   │   ├── Pagamento.jsx
│   │   ├── ProdutoDetalhes.jsx
│   │   ├── Produtos.jsx
│   │   └── Sucesso.jsx
│   │
│   ├── services/
│   │   └── produtosService.js
│   │
│   ├── utils/
│   │   ├── __tests__/
│   │   │   ├── calcularResumoCarrinho.test.js
│   │   │   ├── filtrarProdutos.test.js
│   │   │   └── pagamento.test.js
│   │   ├── calcularResumoCarrinho.js
│   │   ├── filtrarProdutos.js
│   │   └── pagamento.js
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

## Dados e API

Os dados dos produtos estão armazenados no arquivo db.json, utilizando JSON Server para simular uma API REST.

O catálogo contém:

- 12 produtos cadastrados.
- 6 categorias.
- Informações de identificação, nome, descrição, preço, categoria, imagem e estoque.

### Endpoint principal:

```bash
http://localhost:3001/produtos
```

### Consulta de produto individual:

```bash
http://localhost:3001/produtos/1
```

## Como Executar o Projeto

Pré-requisitos

```bash
- Node.js
- npm
```

1. Clonar o repositório

```bash
git clone https://github.com/marcelfcampos/react-ecommerce-platform.git
```

2. Acessar a pasta do projeto

```bash
cd react-ecommerce-platform
```

3. Instalar as dependências

```bash
npm install
```

4. Iniciar a API

- Abra um terminal e execute:

```bash
npm run api
```

A API ficará disponível em:

```bash
http://localhost:3001
```

5. Iniciar a aplicação

- Abra um segundo terminal, na pasta do projeto, e execute:

```bash
npm run dev
```

A aplicação ficará disponível em:

```bash
http://localhost:5173
```

**Importante:** mantenha os dois terminais abertos durante a utilização da aplicação.

## Testes Automatizados

O projeto utiliza Vitest para testar funções relacionadas às principais regras de negócio

Os testes contemplam:

- Filtragem de produtos.
- Cálculo do resumo do carrinho.
- Limpeza e validação dos números de cartão.
- Simulação de aprovação e recusa de pagamentos.

**Resultado da última execução:**

- 3 arquivos de teste aprovados.
- 13 testes aprovados.
- Nenhuma falha.

Para executar os testes:

```bash
npm test
```

Para executar em modo contínuo:

```bash
npm run test:watch
```

## Build de Produção

Para gerar a versão de produção:

```bash
npm run build
```

Para visualizar localmente a versão compilada:

```bash
npm run preview
```

## Organização do Desenvolvimento

O projeto utiliza Git e GitHub para controle de versão e organização do desenvolvimento.

Branches utilizadas:

- main: versão estável do projeto.
- develop: integração das funcionalidades.
- feature/\*: branches destinadas à implementação de funcionalidades específicas.

Os commits seguem mensagens descritivas para identificar as alterações realizadas.

## Melhorias Futuras

- Persistência dos dados do carrinho.
- Filtros de produtos por categoria.
- Ordenação de produtos por preço e nome.
- Integração com um gateway real de pagamento.
- Aprimoramentos de acessibilidade.
- Evolução da experiência de navegação.

## Interface

[![checkout-react - Interface checkout Front-End](public/img/ShopEasy.png)](https://react-ecommerce-platform-tau.vercel.app/produtos)

## Acessar aplicação — React Ecommerce Platform

🔗 [Deploy (Vercel](https://react-ecommerce-platform-tau.vercel.app/produtos)

---

## Links do Projeto

- 🔗 [GitHub (Repositório)](https://github.com/marcelfcampos/react-ecommerce-platform)

- 🔗 [Trello (Kanban)](https://trello.com/invite/b/6ae4969af970e1946794c75d/ATTI49802ca56c6dec384700469285ba49db2DEA126A/react-ecommerce-platform)

- 🔗 [Deploy (Vercel)](https://react-ecommerce-platform-tau.vercel.app/produtos)

## Redes Sociais

- 🔗 [LinkedIn](https://www.linkedin.com/in/marcelfcampos/)
- 🔗 [Instagram](https://www.instagram.com/arqmarcelcampos/)
- 🔗 [GitHub](https://github.com/marcelfcampos)

## Autor

**Marcel Ferreira Campos**

Formado em Arquitetura e Urbanismo, trago para a área de tecnologia a combinação entre pensamento criativo e estruturado, aplicando conceitos de design, usabilidade e lógica construtiva ao desenvolvimento de interfaces digitais.
