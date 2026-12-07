# API de Filmes — Projeto Trainee Síntese Jr.

API REST de um catálogo de filmes com carrinho de compras, feita em grupo para concluir o programa de trainee da **Síntese Jr.**, a Empresa Júnior de Sistemas de Informação da USP (grupo 2, primeiro semestre de 2026).

## Minha parte no projeto

O projeto foi feito em grupo. Eu (Breno Martins de Souza) fiz:

- A estrutura geral do back-end (organização das pastas em camadas)
- A configuração do servidor
- A rota que lista o carrinho (`GET /carrinho`)
- As rotas de adicionar ao carrinho (`POST /carrinho/:id`) e limpar o carrinho (`DELETE /carrinho`)
- A paginação da listagem de filmes
- Os filtros por gênero e por país de produção
- A estrutura básica da documentação com Swagger

## Tecnologias

- Node.js + Express 5
- MongoDB com Mongoose
- dotenv e CORS
- csv-parser (script de importação de filmes)

## Estrutura

```text
backend/
  scripts/
    seed.js       importa filmes de um CSV para o MongoDB
  src/
    configs/      conexão com o banco
    controllers/  recebem as requisições e validam parâmetros
    services/     regras de negócio e consultas
    models/       schema do filme (coleção "movies")
    docs/         definição do Swagger
    routes.js     rotas da API
    server.js     ponto de entrada
```

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Mensagem de boas-vindas |
| GET | `/produtos` | Lista filmes com paginação e filtros |
| GET | `/carrinho` | Lista os filmes que estão no carrinho |
| POST | `/carrinho/:id` | Adiciona um filme ao carrinho |
| PATCH | `/carrinho/:id` | Remove um filme do carrinho |
| DELETE | `/carrinho` | Esvazia o carrinho |

O `:id` é o `_id` do filme no MongoDB. O carrinho é um campo `isCarrinho` em cada filme: adicionar ou remover só muda esse campo, sem apagar o filme do banco.

### Parâmetros de `GET /produtos`

| Parâmetro | Descrição | Padrão |
|---|---|---|
| `search` | Busca no título (sem diferenciar maiúsculas) | — |
| `category` | Filtra por gênero | — |
| `production_countries` | Filtra por país de produção | — |
| `page` | Número da página | 1 |
| `limit` | Filmes por página (máximo 100) | 20 |

Exemplo:

```http
GET /produtos?category=Action&page=2&limit=50
```

Resposta:

```json
{
  "produtos": [ { "_id": "...", "title": "...", "genres": ["Action"], "isCarrinho": false } ],
  "pagina": 2,
  "limite": 50,
  "total": 1234,
  "totalPaginas": 25
}
```

## Como executar

### Pré-requisitos

- Node.js e npm
- Um banco MongoDB (local ou MongoDB Atlas)

### Passos

```bash
cd backend
npm install
```

Crie o arquivo `backend/.env`:

```env
MONGO_URI=sua_string_de_conexao_mongodb
PORTA=3000
```

A variável da porta se chama `PORTA`. Se ela não existir, a API usa a porta 3000.

Para popular o banco, coloque um arquivo `movies.csv` em `backend/data/` e rode:

```bash
node scripts/seed.js
```

O script apaga a coleção `movies` e insere até 10.000 filmes do CSV. O CSV não está no repositório: a pasta `data/` está no `.gitignore`.

Para iniciar a API:

```bash
npm run dev   # com nodemon
# ou
npm start
```

A API fica em `http://localhost:3000`.

## Situação atual

- As rotas têm anotações Swagger e a especificação está em `src/docs/swagger.js`, mas a interface do Swagger ainda não está ligada ao servidor.
- Login, cadastro e carrinho por usuário estavam planejados e não foram implementados: hoje o carrinho é único para toda a API.

A pasta `backend/` também tem um README escrito pelo grupo, com mais detalhes da arquitetura.
