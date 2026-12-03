
const mongoose = require("mongoose");

const authorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    nationality: {
        type: String
    },

    birthDate: {
        type: Date
    },

    biography: {
        type: String
    }
});

module.exports = mongoose.model("Author", authorSchema);
