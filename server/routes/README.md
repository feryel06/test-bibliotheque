## 1. Présentation du projet

Ce projet consiste à développer une application web de gestion de bibliothèque en utilisant la stack MERN :

- MongoDB : base de données NoSQL.
- Express.js : framework Backend.
- React.js : bibliothèque Frontend.
- Node.js : environnement d'exécution JavaScript.

L'application permet de gérer les livres, les auteurs, les lecteurs et les emprunts.

## 2. Fonctionnalités principales

- Ajouter un livre.
- Afficher la liste des livres.
- Modifier un livre.
- Supprimer un livre.
- Rechercher un livre par son titre.
- Filtrer les livres par genre.
- Afficher les statistiques par genre.
- Afficher les statistiques par année.
- Afficher les statistiques par mois.

## 3. Structure du projet

```text
bibliotheque-mern/
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Book.js
│   │   ├── Author.js
│   │   ├── Reader.js
│   │   └── Loan.js
│   ├── routes/
│   │   └── bookRoutes.js
│   ├── server.js
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## 4. Collections MongoDB

La base de données utilisée est `bibliotheque`.

Elle contient les collections suivantes :

- books : informations sur les livres.
- authors : informations sur les auteurs.
- readers : informations sur les lecteurs.
- loans : informations sur les emprunts.

## 5. Relations MongoDB

### Relation intégrée (Embedded)

Les avis des lecteurs (`reviews`) sont intégrés directement dans les documents de la collection `books`.

### Relation référencée (Referenced)

La collection `loans` contient des références vers les collections `readers` et `books`.

Cette organisation permet d'éviter la duplication des informations.

## 6. Installation et lancement

### Prérequis

- Node.js
- npm
- MongoDB
- Visual Studio Code

### Lancer le Backend

Ouvrir un terminal dans le dossier `server` :

```bash
npm install
node server.js
```

Le Backend fonctionne sur :

http://localhost:5001

### Lancer le Frontend

Ouvrir un deuxième terminal dans le dossier `client` :

```bash
npm install
npm run dev
```

Le Frontend fonctionne sur :

http://localhost:5173

## 7. API REST

| Méthode | Route | Description |
|---|---|---|
| GET | /api/books | Afficher les livres |
| GET | /api/books/:id | Afficher un livre |
| POST | /api/books | Ajouter un livre |
| PUT | /api/books/:id | Modifier un livre |
| DELETE | /api/books/:id | Supprimer un livre |
| GET | /api/books/search/text?q=... | Rechercher un livre |
| GET | /api/books/stats/genre | Statistiques par genre |
| GET | /api/books/stats/year | Statistiques par année |
| GET | /api/books/stats/month | Statistiques par mois |

## 8. Agrégations MongoDB

Le projet utilise les opérateurs suivants :

- `$group` : regrouper les documents.
- `$sum` : calculer le nombre de livres.
- `$avg` : calculer le prix moyen.
- `$year` : extraire l'année d'une date.
- `$month` : extraire le mois d'une date.
- `$sort` : trier les résultats.

## 9. Conclusion

Ce projet nous a permis de mettre en pratique les technologies MERN, la gestion d'une base de données MongoDB, les opérations CRUD, les relations entre collections et les pipelines d'agrégation.
