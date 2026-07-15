const Reservation = require("../models/Reservation");
const Catway = require("../models/Catway");

/**
 * Récupère toutes les réservations d'un catway.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getAllReservations(req, res) {
  try {
    const catwayNumber = Number(req.params.id);

    const catway = await Catway.findOne({ catwayNumber });

    if (!catway) {
      return res.status(404).json({
        message: "Catway introuvable.",
      });
    }

    const reservations = await Reservation.find({ catwayNumber }).sort({
      startDate: 1,
    });

    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des réservations.",
      error: error.message,
    });
  }
}

/**
 * Récupère une réservation précise.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getReservationById(req, res) {
  try {
    const catwayNumber = Number(req.params.id);
    const reservationId = req.params.idReservation;

    const reservation = await Reservation.findOne({
      _id: reservationId,
      catwayNumber,
    });

    if (!reservation) {
      return res.status(404).json({
        message: "Réservation introuvable.",
      });
    }

    res.status(200).json(reservation);
  } catch (error) {
    res.status(400).json({
      message: "Erreur lors de la récupération de la réservation.",
      error: error.message,
    });
  }
}

/**
 * Crée une réservation pour un catway.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function createReservation(req, res) {
  try {
    const catwayNumber = Number(req.params.id);
    const { clientName, boatName, startDate, endDate } = req.body;

    const catway = await Catway.findOne({ catwayNumber });

    if (!catway) {
      return res.status(404).json({
        message: "Catway introuvable.",
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return res.status(400).json({
        message: "Les dates saisies sont invalides.",
      });
    }

    if (end <= start) {
      return res.status(400).json({
        message: "La date de fin doit être postérieure à la date de début.",
      });
    }

    const reservation = new Reservation({
      catwayNumber,
      clientName,
      boatName,
      startDate: start,
      endDate: end,
    });

    await reservation.save();

    res.status(201).json(reservation);
  } catch (error) {
    res.status(400).json({
      message: "Erreur lors de la création de la réservation.",
      error: error.message,
    });
  }
}

/**
 * Modifie une réservation.
 *
 * @param {Object} req
 * @param {Object} res
 */
async function updateReservation(req, res) {
  try {
    const catwayNumber = Number(req.params.id);
    const reservationId = req.params.idReservation;

    const reservation = await Reservation.findOne({
      _id: reservationId,
      catwayNumber,
    });

    if (!reservation) {
      return res.status(404).json({
        message: "Réservation introuvable.",
      });
    }

    reservation.clientName = req.body.clientName;
    reservation.boatName = req.body.boatName;
    reservation.startDate = req.body.startDate;
    reservation.endDate = req.body.endDate;

    await reservation.save();

    res.status(200).json(reservation);
  } catch (error) {
    res.status(400).json({
      message: "Erreur lors de la modification de la réservation.",
      error: error.message,
    });
  }
}

/**
 * Supprime une réservation.
 *
 * @param {Object} req
 * @param {Object} res
 */
async function deleteReservation(req, res) {
  try {
    const catwayNumber = Number(req.params.id);
    const reservationId = req.params.idReservation;

    const reservation = await Reservation.findOne({
      _id: reservationId,
      catwayNumber,
    });

    if (!reservation) {
      return res.status(404).json({
        message: "Réservation introuvable.",
      });
    }

    await reservation.deleteOne();

    res.status(200).json({
      message: "Réservation supprimée avec succès.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la suppression de la réservation.",
      error: error.message,
    });
  }
}

module.exports = {
  getAllReservations,
  getReservationById,
  createReservation,
  updateReservation,
  deleteReservation,
};