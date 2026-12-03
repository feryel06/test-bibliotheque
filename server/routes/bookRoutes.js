
const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// =====================================
// 1. AFFICHER TOUS LES LIVRES
// GET /api/books
// =====================================
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().sort({ _id: -1 });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// =====================================
// 2. RECHERCHER UN LIVRE PAR ID
// GET /api/books/:id
// =====================================
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Livre introuvable"
      });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// =====================================
// 3. AJOUTER UN LIVRE
// POST /api/books
// =====================================
router.post("/", async (req, res) => {
  try {
    const book = new Book(req.body);
    const savedBook = await book.save();

    res.status(201).json(savedBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// =====================================
// 4. MODIFIER UN LIVRE
// PUT /api/books/:id
// =====================================
router.put("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title,
        isbn: req.body.isbn,
        price: Number(req.body.price),
        genre: req.body.genre
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!book) {
      return res.status(404).json({
        message: "Livre introuvable"
      });
    }

    res.status(200).json({
      message: "Livre modifié avec succès",
      book: book
    });

  } catch (error) {
    console.log("Erreur modification :", error);

    res.status(400).json({
      message: error.message
    });
  }
});

// =====================================
// 5. SUPPRIMER UN LIVRE
// DELETE /api/books/:id
// =====================================
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Livre introuvable"
      });
    }

    res.status(200).json({
      message: "Livre supprimé avec succès"
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// =====================================
// 6. RECHERCHE TEXTUELLE
// GET /api/books/search/text?q=...
// =====================================
router.get("/search/text", async (req, res) => {
  try {
    const q = req.query.q || "";

    const books = await Book.find({
      title: { $regex: q, $options: "i" }
    });

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// =====================================
// 7. STATISTIQUES PAR GENRE
// GET /api/books/stats/genre
// =====================================
router.get("/stats/genre", async (req, res) => {
  try {
    const stats = await Book.aggregate([
      {
        $group: {
          _id: "$genre",
          nombre: { $sum: 1 },
          prixMoyen: { $avg: "$price" }
        }
      },
      {
        $sort: { nombre: -1 }
      }
    ]);

    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// =====================================
// 8. STATISTIQUES PAR ANNÉE
// GET /api/books/stats/year
// =====================================
router.get("/stats/year", async (req, res) => {
  try {
    const stats = await Book.aggregate([
      {
        $group: {
          _id: { $year: "$publishedDate" },
          nombre: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// =====================================
// 9. STATISTIQUES PAR MOIS
// GET /api/books/stats/month
// =====================================
router.get("/stats/month", async (req, res) => {
  try {
    const stats = await Book.aggregate([
      {
        $group: {
          _id: { $month: "$publishedDate" },
          nombre: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
