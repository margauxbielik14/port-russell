const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
require("dotenv").config();

const catwayRoutes = require("./routes/catwayRoutes");
const reservationRoutes = require("./routes/reservationRoutes");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const pageRoutes = require("./routes/pageRoutes");

const requireAuth = require("./middlewares/authMiddleware");

const {
  showDashboard,
} = require("./controllers/dashboardController");

const app = express();
const PORT = process.env.PORT || 3000;

// Nécessaire pour les cookies sécurisés derrière le proxy de Render
app.set("trust proxy", 1);

// Configuration du moteur de vues
app.set("view engine", "ejs");
app.set("views", "./views");

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Fichiers statiques : CSS, images et JavaScript côté navigateur
app.use(express.static("public"));

// Gestion des sessions utilisateurs
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collectionName: "sessions",
    }),

    cookie: {
      maxAge: 1000 * 60 * 60,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    },
  })
);

// Connexion à MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connecté à MongoDB");
  })
  .catch((error) => {
    console.log("❌ Erreur MongoDB :", error);
  });

// Route d'accueil
app.get("/", (req, res) => {
  res.render("index");
});

// Route de la documentation
app.get("/documentation", (req, res) => {
  res.render("documentation", {
    user: req.session.user || null,
  });
});

// Route du tableau de bord
app.get("/dashboard", requireAuth, showDashboard);

// Routes privées de l'API
app.use("/catways", requireAuth, catwayRoutes);
app.use("/catways", requireAuth, reservationRoutes);
app.use("/users", requireAuth, userRoutes);

// Routes d'authentification
app.use("/", authRoutes);

// Routes des pages de gestion
app.use("/", pageRoutes);

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});