# StockFlow — Sistema de Gerenciamento de Estoque

API REST desenvolvida com Node.js, Express e MySQL para gerenciamento de produtos, categorias e movimentações de estoque.

O StockFlow permite cadastrar produtos, organizar categorias e controlar entradas e saídas de mercadorias, atualizando automaticamente a quantidade disponível em estoque.

## Tecnologias utilizadas

- Node.js
- Express
- MySQL
- MySQL2
- JavaScript
- Postman

## Funcionalidades

### Produtos
- Cadastrar produtos.
- Listar todos os produtos.
- Consultar produto por ID.
- Atualizar produtos.
- Excluir produtos.
- Associar produtos a categorias.
- Validar informações antes do cadastro e da atualização.

### Categorias
- Cadastrar categorias.
- Listar categorias.
- Consultar categoria por ID.
- Atualizar categorias.
- Excluir categorias.
- Impedir a exclusão de categorias que possuem produtos associados.

### Movimentações de estoque
- Registrar entradas de produtos.
- Registrar saídas de produtos.
- Atualizar automaticamente a quantidade em estoque.
- Impedir saídas superiores ao estoque disponível.
- Consultar o histórico de movimentações.

As movimentações utilizam transações SQL para manter o registro da operação e a quantidade em estoque consistentes.

## Estrutura do projeto

```text
stockflow/
├── database/
│   └── stockflow.sql
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── productController.js
│   │   ├── categoryController.js
│   │   └── stockMovementController.js
│   ├── models/
│   │   ├── productModel.js
│   │   ├── categoryModel.js
│   │   └── stockMovementModel.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   ├── categoryRoutes.js
│   │   └── stockMovementRoutes.js
│   └── app.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Como executar o projeto

### 1. Pré-requisitos

- Node.js instalado.
- MySQL instalado e em execução.
- Git (opcional, para clonar o repositório).

### 2. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

```bash
cd stockflow
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o banco de dados

Execute o script `database/stockflow.sql` no MySQL Workbench.

### 5. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=stockflow
DB_PORT=3306
```

Substitua `sua_senha` pela senha configurada no seu MySQL.

### 6. Iniciar a aplicação

Para iniciar em modo de desenvolvimento:

```bash
npm run dev
```

Para iniciar normalmente:

```bash
npm start
```

A API estará disponível em:

```text
http://localhost:3000
```

## Endpoints da API

Base URL: `http://localhost:3000`

### Produtos — `/api/products`

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/products` | Listar produtos |
| GET | `/api/products/:id` | Buscar produto por ID |
| POST | `/api/products` | Cadastrar produto |
| PUT | `/api/products/:id` | Atualizar produto |
| DELETE | `/api/products/:id` | Excluir produto |

### Categorias — `/api/categories`

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/categories` | Listar categorias |
| GET | `/api/categories/:id` | Buscar categoria por ID |
| POST | `/api/categories` | Cadastrar categoria |
| PUT | `/api/categories/:id` | Atualizar categoria |
| DELETE | `/api/categories/:id` | Excluir categoria |

### Movimentações — `/api/movements`

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/movements` | Listar movimentações |
| POST | `/api/movements` | Registrar movimentação |

## Exemplos de requisições

### Cadastrar produto

`POST /api/products`

```json
{
  "name": "Notebook Dell Inspiron",
  "description": "Notebook para escritório",
  "price": 4300.00,
  "quantity": 15,
  "category_id": 1
}
```

### Registrar entrada no estoque

`POST /api/movements`

```json
{
  "product_id": 1,
  "type": "entrada",
  "quantity": 10
}
```

### Registrar saída do estoque

`POST /api/movements`

```json
{
  "product_id": 1,
  "type": "saida",
  "quantity": 5
}
```

## Tratamento de erros

A API possui validações para evitar dados inválidos, incluindo:

- Campos obrigatórios não preenchidos.
- Preços e quantidades inválidos.
- IDs inexistentes ou inválidos.
- Categorias que não existem.
- Tentativas de saída superiores ao estoque disponível.

## Objetivo

Projeto desenvolvido com o objetivo de praticar desenvolvimento backend, construção de APIs REST, integração com banco de dados relacional, operações CRUD e controle de movimentações utilizando transações SQL.