
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [statsGenre, setStatsGenre] = useState([]);
  const [statsYear, setStatsYear] = useState([]);
  const [statsMonth, setStatsMonth] = useState([]);

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");

  const [title, setTitle] = useState("");
  const [isbn, setIsbn] = useState("");
  const [price, setPrice] = useState("");
  const [newGenre, setNewGenre] = useState("");
  const [editId, setEditId] = useState(null);

  // Charger tous les livres
  function loadBooks() {
    fetch("http://localhost:5001/api/books")
      .then(response => response.json())
      .then(data => setBooks(data))
      .catch(error => console.log(error));
  }

  // Charger les statistiques
  function loadStats() {
    fetch("http://localhost:5001/api/books/stats/genre")
      .then(response => response.json())
      .then(data => setStatsGenre(data))
      .catch(error => console.log(error));

    fetch("http://localhost:5001/api/books/stats/year")
      .then(response => response.json())
      .then(data => setStatsYear(data))
      .catch(error => console.log(error));

    fetch("http://localhost:5001/api/books/stats/month")
      .then(response => response.json())
      .then(data => setStatsMonth(data))
      .catch(error => console.log(error));
  }

  // Charger les données au démarrage
  useEffect(() => {
    loadBooks();
    loadStats();
  }, []);

  // Rechercher un livre
  function searchBooks() {
    fetch(
      `http://localhost:5001/api/books/search/text?q=${encodeURIComponent(search)}`
    )
      .then(response => response.json())
      .then(data => setBooks(data))
      .catch(error => console.log(error));
  }

  // Ajouter un livre
  function addBook(e) {
    e.preventDefault();

    fetch("http://localhost:5001/api/books", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: title.trim(),
        isbn: isbn.trim(),
        price: Number(price),
        genre: newGenre.trim(),
        publishedDate: new Date()
      })
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Erreur lors de l'ajout");
        }
        return response.json();
      })
      .then(() => {
        alert("Livre ajouté avec succès !");

        setTitle("");
        setIsbn("");
        setPrice("");
        setNewGenre("");
        setSearch("");
        setGenre("");

        loadBooks();
        loadStats();
      })
      .catch(error => alert(error.message));
  }

  // Remplir le formulaire pour modifier un livre
  function editBook(book) {
    setEditId(book._id);
    setTitle(book.title);
    setIsbn(book.isbn);
    setPrice(book.price);
    setNewGenre(book.genre);
  }

  // Enregistrer les modifications
  function updateBook(e) {
    e.preventDefault();

    fetch(`http://localhost:5001/api/books/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: title.trim(),
        isbn: isbn.trim(),
        price: Number(price),
        genre: newGenre.trim()
      })
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Erreur lors de la modification");
        }
        return response.json();
      })
      .then(() => {
        alert("Livre modifié avec succès !");

        cancelEdit();
        loadBooks();
        loadStats();
      })
      .catch(error => alert(error.message));
  }

  // Annuler la modification
  function cancelEdit() {
    setEditId(null);
    setTitle("");
    setIsbn("");
    setPrice("");
    setNewGenre("");
  }

  // Supprimer un livre
  function deleteBook(id) {
    if (window.confirm("Voulez-vous vraiment supprimer ce livre ?")) {
      fetch(`http://localhost:5001/api/books/${id}`, {
        method: "DELETE"
      })
        .then(response => {
          if (!response.ok) {
            throw new Error("Erreur lors de la suppression");
          }
          return response.json();
        })
        .then(() => {
          alert("Livre supprimé avec succès !");
          loadBooks();
          loadStats();
        })
        .catch(error => alert(error.message));
    }
  }

  // Filtrer les livres par genre
  const filteredBooks = books.filter(book =>
    genre === "" || book.genre === genre
  );

  // Noms des mois
  const months = [
    "Janvier", "Février", "Mars", "Avril",
    "Mai", "Juin", "Juillet", "Août",
    "Septembre", "Octobre", "Novembre", "Décembre"
  ];

  return (
    <div className="container">

      {/* En-tête */}
      <header>
        <h1>📚 Ma Bibliothèque</h1>
        <p>Gestion et consultation des livres</p>
      </header>

      {/* Formulaire Ajouter / Modifier */}
      <h2>
        {editId ? "✏️ Modifier un livre" : "➕ Ajouter un livre"}
      </h2>

      <form
        className="book-form"
        onSubmit={editId ? updateBook : addBook}
      >
        <input
          type="text"
          placeholder="Titre du livre"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="ISBN"
          value={isbn}
          onChange={e => setIsbn(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Prix en DT"
          value={price}
          onChange={e => setPrice(e.target.value)}
          min="0"
          required
        />

        <input
          type="text"
          placeholder="Genre"
          value={newGenre}
          onChange={e => setNewGenre(e.target.value)}
          required
        />

        <button type="submit">
          {editId ? "Enregistrer les modifications" : "Ajouter le livre"}
        </button>

        {editId && (
          <button type="button" onClick={cancelEdit}>
            Annuler
          </button>
        )}
      </form>

      {/* Recherche */}
      <h2>🔎 Rechercher un livre</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Rechercher..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <button type="button" onClick={searchBooks}>
          Rechercher
        </button>

        <select
          value={genre}
          onChange={e => setGenre(e.target.value)}
        >
          <option value="">Tous les genres</option>
          <option value="Roman">Roman</option>
          <option value="Histoire">Histoire</option>
          <option value="Policier">Policier</option>
          <option value="Aventure">Aventure</option>
          <option value="Science-fiction">Science-fiction</option>
        </select>
      </div>

      {/* Statistiques */}
      <h2>📊 Statistiques des livres</h2>

      <h3>Nombre de livres par genre</h3>

      <div className="books-grid">
        {statsGenre.map((stat, index) => (
          <div className="book-card" key={index}>
            <h3>{stat._id || "Sans genre"}</h3>
            <p>Nombre de livres : {stat.nombre}</p>
            <p>Prix moyen : {stat.prixMoyen?.toFixed(2)} DT</p>
          </div>
        ))}
      </div>

      <h3>Nombre de livres par année</h3>

      <div className="books-grid">
        {statsYear.map(stat => (
          <div className="book-card" key={stat._id}>
            <h3>Année : {stat._id}</h3>
            <p>Nombre de livres : {stat.nombre}</p>
          </div>
        ))}
      </div>

      <h3>Nombre de livres par mois</h3>

      <div className="books-grid">
        {statsMonth.map(stat => (
          <div className="book-card" key={stat._id}>
            <h3>{months[stat._id - 1]}</h3>
            <p>Nombre de livres : {stat.nombre}</p>
          </div>
        ))}
      </div>

      {/* Liste des livres */}
      <h2>📚 Liste des livres ({filteredBooks.length})</h2>

      <div className="books-grid">
        {filteredBooks.map(book => (
          <div className="book-card" key={book._id}>
            <h3>📖 {book.title}</h3>
            <p>Genre : {book.genre}</p>
            <p>Prix : {book.price} DT</p>
            <p>ISBN : {book.isbn}</p>

            <button
              type="button"
              onClick={() => editBook(book)}
            >
              ✏️ Modifier
            </button>

            <button
              type="button"
              onClick={() => deleteBook(book._id)}
            >
              🗑️ Supprimer
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;
