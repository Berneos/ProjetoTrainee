const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Produtos",
      version: "1.0.0",
      description: "Documentação da API",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
    components: {
      schemas: {
        Produto: {
          type: "object",
          required: ["id", "title"],
          properties: {
            id: {
              type: "integer",
              description: "Identificador único do produto",
              example: 862,
            },
            title: {
              type: "string",
              description: "Título do produto",
              example: "Toy Story",
            },
            genres: {
              type: "array",
              description: "Lista de gêneros",
              items: {
                type: "string",
              },
              example: ["Animation", "Comedy", "Family"],
            },
            adult: {
              type: "boolean",
              description: "Indica se o conteúdo é para adultos",
              example: false,
            },
            runtime: {
              type: "integer",
              description: "Duração em minutos",
              example: 81,
            },
            revenue: {
              type: "integer",
              description: "Receita arrecadada",
              example: 394436586,
            },
            backdropPath: {
              type: "string",
              description: "Caminho da imagem de fundo",
              example: "/hEQRMVO7jcjTQKVkpEP5Qo3m75.jpg",
            },
            status: {
              type: "string",
              description: "Status do produto",
              example: "Released",
            },
            releaseDate: {
              type: "string",
              format: "date-time",
              description: "Data de lançamento",
              example: "1995-11-22T00:00:00.000Z",
            },
            voteAverage: {
              type: "number",
              format: "float",
              description: "Média das avaliações",
              example: 7.9,
            },
            voteCount: {
              type: "integer",
              description: "Quantidade de avaliações",
              example: 18542,
            },
            isCarrinho: {
              type: "boolean",
              description: "Indica se o produto está no carrinho",
              example: false,
              default: false,
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes.js"],
};

module.exports = swaggerJsdoc(options);