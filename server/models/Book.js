
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    isbn: {
        type: String,
        required: true,
        unique: true
    },

    genre: {
        type: String
    },

    price: {
        type: Number,
        required: true
    },

    publishedDate: {
        type: Date
    },

    tags: [String],

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Author"
    },

    reviews: [
        {
            readerName: String,
            comment: String,
            rating: Number
        }
    ]
});

module.exports = mongoose.model("Book", bookSchema);
