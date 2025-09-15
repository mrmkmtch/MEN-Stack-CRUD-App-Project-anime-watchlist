const mongoose = require('mongoose');

const animeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    }, 
    genre: [{
        type: String
    }],
    episodes: {
        type: Number,
        min: 1
    },
    status: {
        type: String,
        required: true,
        enum: ['want-to-watch', 'watching', 'completed'],
        default: 'want-to-watch'
    },
    rating: {
        type: Number,
        min: 1,
        max: 10  
    },
    review: {
        type: String,
        maxLength: 500
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Anime', animeSchema);