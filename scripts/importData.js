const mongoose = require("mongoose");
require("dotenv").config();

const Catway = require("../models/Catway");
const Reservation = require("../models/Reservation");

const catways = require("../data/catways.json");
const reservations = require("../data/reservations.json");

/**
 * Importe les catways et les réservations dans MongoDB.
 *
 * @async
 * @returns {Promise<void>}
 */
async function importData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ Connecté à MongoDB");

    // Supprime les anciennes données pour éviter les doublons.
    await Catway.deleteMany({});
    await Reservation.deleteMany({});

    console.log("🗑️ Anciennes données supprimées");

    // Ajoute les données provenant des fichiers JSON.
    await Catway.insertMany(catways);
    await Reservation.insertMany(reservations);

    console.log("✅ Catways importés :", catways.length);
    console.log("✅ Réservations importées :", reservations.length);
  } catch (error) {
    console.error("❌ Erreur pendant l’import :", error);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Connexion MongoDB fermée");
  }
}

importData();