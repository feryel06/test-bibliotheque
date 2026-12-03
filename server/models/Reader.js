
const mongoose = require("mongoose");

const readerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String
    },

    registrationDate: {
        type: Date,
        default: Date.now
    },

    address: {
        city: String,
        country: String
    }
});

module.exports = mongoose.model("Reader", readerSchema);
