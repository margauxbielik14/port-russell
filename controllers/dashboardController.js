const Reservation = require("../models/Reservation");

/**
 * Affiche le tableau de bord.
 *
 * @param {Object} req
 * @param {Object} res
 */
async function showDashboard(req, res) {
  try {
    const today = new Date().toLocaleDateString("fr-FR");

    const currentDate = new Date();

const reservations = await Reservation.find({
  startDate: { $lte: currentDate },
  endDate: { $gte: currentDate },
}).sort({
  startDate: 1,
});

    res.render("dashboard", {
      user: req.session.user,
      today,
      reservations,
    });
  } catch (error) {
    res.status(500).send("Erreur lors du chargement du tableau de bord.");
  }
}

module.exports = {
  showDashboard,
};