const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

    id: {
        type: Number,
        required : true,
        unique: true
    },

    title: {
        type: String,
        required: true
    },

    genres: {
        type: [String],
        default: []
    },

    adult: {
        type: Boolean
    },

    runtime: {
        type: Number
    },

    revenue: {
        type: Number
    },

    backdrop_path: {
        type: String
    },

    status: {
        type: String
    },

    release_date: {
        type: Date
    },

    vote_average: {
        type: Number
    },

    vote_count: {
        type: Number
    },

    isCarrinho: {
        type: Boolean,
        default: false
    },

    budget: {
        type: Number
    },

    homepage: {
        type: String
    },

    imdb_id: {
        type: String
    },

    original_language: {
        type: String
    },

    original_title: {
        type: String
    },

    overview: {
        type: String
    },

    tagline: {
        type: String
    },

    production_companies: {
        type: [String],
        default: []
    },

    production_countries: {
        type: [String],
        default: []
    },

    spoken_languages: {
        type: [String],
        default: []
    },

    keywords: {
        type: [String],
        default: []
    },

    popularity: {
        type: Number
    }

})

const Produto = mongoose.model('produto', productSchema, 'movies')
module.exports = Produto