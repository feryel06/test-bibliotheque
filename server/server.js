
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const bookRoutes = require("./routes/bookRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
    console.log("REQUETE RECUE :", req.method, req.originalUrl);
    next();
});

app.get("/", (req, res) => {
    res.send("Bienvenue dans notre application Bibliotheque !");
});

app.use("/api/books", bookRoutes);

const startServer = async () => {
    await connectDB();

    app.listen(5001, () => {
        console.log("Serveur demarre sur http://localhost:5001");
    });
};

startServer();
