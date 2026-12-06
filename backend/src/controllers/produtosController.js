const produtosService = require('../services/produtosService');
const { isValidObjectId } = require('mongoose');

class ProdutosController {

    async getCarrinho(req, res) {

        try {

            const carrinho = await produtosService.getCarrinho();
            return res.status(200).json(carrinho);

        }
        catch (error) {
            return res.status(500).json({error: "Erro ao buscar produtos que estão no carrinho: " + error.message });
        }

    }

    async deleteCarrinho(req, res) {
        try {
            const { id } = req.params;

            if (!isValidObjectId(id)) {
                return res.status(400).json({ error: "Id inválido" });
            }

            const deletado = await produtosService.deleteCarrinho(id);

            if (!deletado) {
                return res.status(404).json({
                    error: "Produto não encontrado"
                });
            }

            return res.status(200).json({
                message: "Produto removido do carrinho",
                deletado
            });
        }
        catch(error) {
            return res.status(500).json({
                error: "Erro ao remover produto do carrinho: " + error.message
            });
        }
    }


    //produtos
    async getProduto(req, res) {
        try {

            const { search, category, production_countries } = req.query;

            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 20;

            if (!Number.isInteger(page) || page < 1) {
                return res.status(400).json({
                    error: "A página deve ser um número inteiro maior que zero"
                });
            }

            if (!Number.isInteger(limit) || limit < 1) {
                return res.status(400).json({
                    error: "O limite deve ser um número inteiro maior que zero"
                });
            }

            const limiteMaximo = 100;

            if (limit > limiteMaximo) {
                return res.status(400).json({
                    error: `O limite máximo é ${limiteMaximo}`
                });
            }

            const resultado = await produtosService.getProduto(
                search,
                category,
                production_countries,
                page,
                limit
            );

            return res.status(200).json(resultado);

        }
        catch (error) {
            return res.status(500).json({
                message: "Erro ao buscar produtos",
                error: error.message
            });
        }
    }

    async limparCarrinho(req, res) {

        try{
            await produtosService.limparCarrinho();
            return res.status(200).json({message: "Carrinho limpo com sucesso!"});
        }
        catch(error){
            return res.status(500).json({message: "Erro ao limpar carrinho: " + error.message});
        }

    }

    async adicionarAoCarrinho(req, res) {
        try {
            const { id } = req.params;

            if (!isValidObjectId(id)) {
                return res.status(400).json({ error: "Id inválido" });
            }

            const produto = await produtosService.adicionarAoCarrinho(id);

            return res.status(200).json(produto);
        } 
        catch (error) {
            return res.status(500).json({
                message: "Erro ao adicionar ao carrinho: " + error.message
            });
        }
    }
}

module.exports = new ProdutosController();