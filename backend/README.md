# Documentação - Backend API de filmes

Esta é a documentação do backend do projeto trainee do grupo 2 da Síntese Jr. do primeiro semestre de 2026, o mesmo foi feito utilizando Node.js, para criar uma API rest com o objetivo de fazer um sistema completo para a compra de filmes, utilizando um sistema de carrinho.
Este projeto foi feito a fim de fixar e aprofundar os conhecimentos previamente obtidos na Trilha Trainee feita por todos os Trainees que entraram na Síntese no período previamente mencionado

## Tabela de conteúdos

- [Arquitetura](#arquitetura)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Features](#features)
- [Endpoints da API](#endpoints-da-api)
- [Instruções de execução](#instruções-de-execução)
- [Contribua com o projeto](#contribua-com-o-projeto)
- [Extra](#extra---adicione-badges)

## Arquitetura

A arquitetura utilizada para este projeto foi a MVC (Model, View, Controller), dividindo a aplicação em três camadas principais.

- Model basicamente cuida dos dados, regras de negócio e a conexão com o banco de dados
- View se trata da interface visual para o usuário
- Controller recebe os pedidos do usuário e conecta as outras duas camadas

Além disso, foram utilizadas as seguintes tecnologias para desenvolvimento do backend.

**Node.js**

*O Node.js foi utilizado para o backend por ser o framework aprendido durante a trilha trainee, sendo uma maneira simples e que não requer muito aprofundamento para a criação de uma API Rest, porém, apesar disso, não deixa de ser uma ferramenta poderosa que pode criar backends robustos.*

**Express**

*O Express é o framework utilizado com o node a fim de tornar toda a API possível, o mesmo simplifica a criação de aplicações server-side, poupando trabalho e tempo que seriam gastos a toa caso o sistema fosse feito puramente com Node.*

**MongoDB**

*O MongoDB, um banco de dados não relacional, foi o escolhido para o armazenamento de dados do backend, sua simplicidade e efetividade permitiu uma integração rápida entre o sistema e o banco de dados em si, já que o mesmo permite uma flexibilidade gigantesca*

## Estrutura do projeto

O backend foi organizado seguindo o padrão arquitetural MVC (Model, View e Controller), separando as responsabilidades da aplicação em diferentes camadas. Além disso, foi utilizada uma camada de serviços (`services`) para centralizar as regras de negócio e facilitar a manutenção do código.

A estrutura principal do projeto está organizada da seguinte forma:

```text
backend/
│
├── src/
│   ├── configs/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
│
├── package.json
├── .env
└── README.md
```

Essa organização permite uma melhor separação de responsabilidades, tornando o código mais organizado, escalável e fácil de manter.

## Features

Aqui você descreve as principais features do sistema, de preferência com foto do fluxo da feature ou uma descrição breve do que ela faz.

1. Pesquisa de filmes 
(Insira exemplo aqui)

2. Adição e Remoção de filmes de um carrinho

3. Login e cadastro (a fazer)

4. Carrinho conectado com Usuário (a fazer)

## Endpoints da API

A API disponibiliza endpoints para consulta dos filmes cadastrados e gerenciamento do carrinho de compras.

Todas as respostas da API são retornadas no formato JSON.

A URL base para execução local é:

```
http://localhost:<PORTA>/
```

---

### Rota inicial

#### `GET /`

Retorna uma mensagem de boas-vindas da API.

#### Exemplo de resposta

```json
{
  "message": "Bem-vindo à API de Filmes!"
}
```

---

### Filmes

#### `GET /produtos`

Retorna todos os filmes cadastrados no banco de dados.


#### Exemplo de resposta

```json
[
  {
  "produtos": [
    {
      "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
      "id": 1,
      "title": "Nome do Filme",
      "genres": [
        "Ação",
        "Aventura"
      ],
      "runtime": 120,
      "status": "Released",
      "voteAverage": 7.8,
      "isCarrinho": false
    }
  ],
  "pagina": 1,
  "limite": 20,
  "total": 10000,
  "totalPaginas": 500
  }
]
```


#### `GET /produtos?page=<numero>&limit=<numero>`

A página e a quantidade de filmes por página podem ser definidas através dos parâmetros page e limit.

#### Exemplo de requisição

```http
GET /produtos?page=1&limit=50
```

---

#### `GET /produtos?search=<texto>`

Permite realizar uma busca por filmes utilizando um texto informado como parâmetro.

A pesquisa verifica se o termo informado está presente no título ou no gênero dos filmes cadastrados, retornando apenas os resultados correspondentes.

Caso o parâmetro `search` não seja informado, todos os filmes são retornados normalmente.

#### Exemplo de requisição

```http
GET /produtos?search=batman```

#### Exemplo de resposta

```json
[
  {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "title": "Batman Begins",
    "genres": [
      "Action",
      "Adventure"
    ],
    "isCarrinho": false
  }
]
```

#### `GET /produtos?category=<texto>`

O parâmetro category permite filtrar os filmes por um gênero específico.
A pesquisa não diferencia letras maiúsculas e minúsculas.

#### Exemplo de requisição

```http
GET /produtos?category=Action```
---

### Carrinho

#### `GET /carrinho`

Retorna todos os filmes que estão atualmente adicionados ao carrinho.

A busca é realizada utilizando o campo `isCarrinho`, retornando apenas os filmes cujo valor esteja definido como `true`.

#### Exemplo de resposta

```json
[
  {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "title": "Interstellar",
    "genres": [
      "Sci-Fi"
    ],
    "isCarrinho": true
  }
]
```

---

#### `POST /carrinho/:id`

Adiciona um filme ao carrinho, alterando o campo `isCarrinho` para `true`.

#### Parâmetros

| Nome | Tipo | Local | Descrição |
|------|------|-------|-----------|
| id | String | URL | Identificador do filme que será adicionado ao carrinho |

#### Exemplo de requisição

```http
POST /carrinho/64f1a2b3c4d5e6f7a8b9c0d1
```

#### Exemplo de resposta

Retorna o objeto do filme atualizado com `isCarrinho: true`.

---

#### `DELETE /carrinho`

Remove todos os filmes do carrinho.

Esse endpoint não remove os filmes do banco de dados, apenas altera o campo `isCarrinho` para `false`, limpando o carrinho atual.

#### Exemplo de resposta

```json
{
  "message": "Carrinho limpo com sucesso!"
}
```

---

#### `PATCH /carrinho/:title`

Remove um filme do carrinho recebendo o id como parâmetro.

#### Exemplo de requisição

```http
PATCH /carrinho/507f191e810c19729de860ea
```

#### Exemplo de resposta

```json
{
  "message": "Produto removido do carrinho!"
}
```

## Instruções de execução

Antes de iniciar o backend, é necessário instalar as dependências do projeto.

Na pasta `backend`, execute:

```bash
npm install
```

Após a instalação, configure o arquivo `.env` com as informações necessárias para conexão com o banco de dados.

Exemplo:

```env
PORT=3000
MONGO_URI=sua_string_de_conexao_mongodb
```

Para iniciar o servidor em modo desenvolvimento, utilizando o Nodemon:

```bash
npm run dev
```

Para iniciar o servidor normalmente:

```bash
npm start
```

O backend estará disponível em:

```
http://localhost:<PORTA>/
```