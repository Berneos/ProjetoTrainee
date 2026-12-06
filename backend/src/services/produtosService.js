const express = require('express');
const mongoose = require('mongoose');
const produto = require('../models/produtoModel');

class ProdutosService {

    //carrinho
    async getCarrinho() {

        try {
            let carrinho = await produto.find({isCarrinho: true});
            return carrinho;
        }
        catch (error) {
            throw new Error('Erro ao buscar produtos no carrinho: ' + error.message);
        }

    }


    async deleteCarrinho(id) {
        try {
            const deletado = await produto.findByIdAndUpdate(
                id,
                { isCarrinho: false },
                { new: true }
            );

            return deletado;
        }
        catch(error) {
            throw new Error('Erro ao deletar produto: ' + error.message);
        }
    }

    //produtos
    async getProduto(search, category, production_countries, page = 1, limit = 20) {
    try {

        const filtro = {};

        // Filtro por título
        if (search) {
            const regex = new RegExp(search, 'i');

            filtro.title = regex;
        }

        // Filtro por categoria
        if (category) {
            const regex = new RegExp(category, 'i');

            filtro.genres = regex;
        }

        // Filtro por categoria
        if (production_countries) {
            const regex = new RegExp(production_countries, 'i');

            filtro.production_countries = regex;
        }

        const skip = (page - 1) * limit;

        const produtos = await produto
            .find(filtro)
            .sort({ _id: 1 })
            .skip(skip)
            .limit(limit);

        const total = await produto.countDocuments(filtro);

        const totalPaginas = Math.ceil(total / limit);

        return {
            produtos,
            pagina: page,
            limite: limit,
            total,
            totalPaginas
        };

        } catch (error) {
            throw new Error(
                'Erro ao buscar produtos: ' + error.message
            );
        }
    }

    async limparCarrinho() {

        try {
        const resultado = await produto.updateMany(
            { isCarrinho: true },
            { $set: { isCarrinho: false } }
        );

        return resultado.modifiedCount;
        } catch (error) {
            throw new Error('Erro ao limpar carrinho: ' + error.message);
        }

    }

async adicionarAoCarrinho(id) {
    try {
        const produtoItem = await produto.findByIdAndUpdate(
            id,
            { isCarrinho: true },
            { new: true }
        );

        if (!produtoItem) {
            throw new Error('Produto não encontrado');
        }

        return produtoItem;

    } catch (error) {
        throw new Error('Erro ao adicionar ao carrinho: ' + error.message);
    }
}
}

module.exports = new ProdutosService();