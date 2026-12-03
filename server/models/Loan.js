
const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema({
    reader: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Reader",
        required: true
    },

    book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
        required: true
    },

    loanDate: {
        type: Date,
        default: Date.now
    },

    returnDate: {
        type: Date
    },

    status: {
        type: String,
        enum: ["En cours", "Retourne", "En retard"],
        default: "En cours"
    },

    duration: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model("Loan", loanSchema);
