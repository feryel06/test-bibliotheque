
const mongoose = require("mongoose");
const connectDB = require("../config/db");

const Book = require("../models/Book");
const Author = require("../models/Author");

const generateBooks = async () => {
    try {
        await connectDB();

        // Supprimer les anciennes données de test
        await Book.deleteMany({});
        await Author.deleteMany({});

        // Creer 10 auteurs
        const authors = await Author.insertMany([
            { name: "Victor Hugo", nationality: "Francaise" },
            { name: "Albert Camus", nationality: "Francaise" },
            { name: "Jules Verne", nationality: "Francaise" },
            { name: "Moliere", nationality: "Francaise" },
            { name: "William Shakespeare", nationality: "Anglaise" },
            { name: "George Orwell", nationality: "Anglaise" },
            { name: "Jane Austen", nationality: "Anglaise" },
            { name: "Paulo Coelho", nationality: "Bresilienne" },
            { name: "Naguib Mahfouz", nationality: "Egyptienne" },
            { name: "Tahar Ben Jelloun", nationality: "Marocaine" }
        ]);

        const genres = [
            "Roman",
            "Science-fiction",
            "Policier",
            "Histoire",
            "Aventure"
        ];

        const books = [];

        // Generer 10000 livres
        for (let i = 1; i <= 10000; i++) {

            const randomAuthor =
                authors[Math.floor(Math.random() * authors.length)];

            const randomGenre =
                genres[Math.floor(Math.random() * genres.length)];

            books.push({
                title: "Livre " + i,
                isbn: "ISBN-" + i,
                genre: randomGenre,
                price: Math.floor(Math.random() * 100) + 10,
                publishedDate: new Date(
                    2000 + Math.floor(Math.random() * 26),
                    Math.floor(Math.random() * 12),
                    1
                ),
                tags: [randomGenre, "Bibliotheque"],
                author: randomAuthor._id,
                reviews: [
                    {
                        readerName: "Lecteur " + i,
                        comment: "Tres bon livre",
                        rating: Math.floor(Math.random() * 5) + 1
                    }
                ]
            });
        }

        await Book.insertMany(books);

        console.log("10000 livres inseres avec succes !");

        const count = await Book.countDocuments();

        console.log("Nombre total de livres :", count);

        await mongoose.connection.close();

    } catch (error) {
        console.log("Erreur :", error);
        await mongoose.connection.close();
        process.exit(1);
    }
};

generateBooks();
