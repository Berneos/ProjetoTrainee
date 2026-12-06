const { Router } = require("express");
const routes = new Router();

const produtosController = require("./controllers/produtosController");

routes.get("/", (req, res) => {
  return res.json({ message: "Bem-vindo à API de Filmes!" });
});

/**
 * @swagger
 * /carrinho:
 *   get:
 *     summary: Lista todos os filmes atualmente no carrinho
 *     tags:
 *       - Carrinho
 *     responses:
 *       200:
 *         description: Lista de filmes no carrinho.
 */
//Pega todos os itens do carrinho
routes.get("/carrinho", produtosController.getCarrinho);

/**
 * @swagger
 * /carrinho/{id}:
 *   patch:
 *     summary: Remove um filme do carrinho
 *     tags:
 *       - Carrinho
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Produto removido do carrinho com sucesso.
 */
routes.patch("/carrinho/:id", produtosController.deleteCarrinho);

/**
 * @swagger
 * /produtos:
 *   get:
 *     summary: Lista produtos/filmes com paginação e filtros
 *     tags:
 *       - Produtos
 *       - Filmes
 *
 *     parameters:
 *       - in: query
 *         name: search
 *         required: false
 *         description: Pesquisa pelo título do filme
 *         schema:
 *           type: string
 *
 *       - in: query
 *         name: category
 *         required: false
 *         description: Filtra filmes por gênero/categoria
 *         schema:
 *           type: string
 *           example: Action
 * 
 *      - in: query
 *         name: production_countries
 *         required: false
 *         description: Filtra filmes por país de produção
 *         schema:
 *           type: string
 *           example: Action
 *
 *       - in: query
 *         name: page
 *         required: false
 *         description: Número da página
 *         schema:
 *           type: integer
 *           default: 1
 *           minimum: 1
 *
 *       - in: query
 *         name: limit
 *         required: false
 *         description: Quantidade de filmes por página
 *         schema:
 *           type: integer
 *           default: 20
 *           minimum: 1
 *           maximum: 100
 *
 *     responses:
 *       200:
 *         description: Lista paginada de produtos/filmes.
 */
routes.get("/produtos", produtosController.getProduto);

/**
 * @swagger
 * /carrinho:
 *   delete:
 *     summary: Limpa todos os filmes do carrinho
 *     tags:
 *       - Carrinho
 *       - Limpar
 *     responses:
 *       200:
 *         description: Limpeza do carrinho.
 */
//Limpa todos os itens do carrinho
routes.delete("/carrinho", produtosController.limparCarrinho);

/**
 * @swagger
 * /carrinho/{id}:
 *   post:
 *     summary: Adiciona um filme ao carrinho com base no ID do produto/filme
 *     tags:
 *       - Produtos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do produto
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Produto encontrado.
 */
//Adiciona um item ao carrinho com base no id
routes.post("/carrinho/:id", produtosController.adicionarAoCarrinho);

module.exports = routes;
