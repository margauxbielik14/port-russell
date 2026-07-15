const express = require("express");
const {
  getAllReservations,
  getReservationById,
  createReservation,
  updateReservation,
  deleteReservation,
} = require("../controllers/reservationController");

const router = express.Router();

/**
 * @route GET /catways/:id/reservations
 * @description Récupère toutes les réservations d'un catway.
 */
router.get("/:id/reservations", getAllReservations);

/**
 * @route GET /catways/:id/reservations/:idReservation
 * @description Récupère une réservation précise.
 */
router.get("/:id/reservations/:idReservation", getReservationById);

/**
 * @route POST /catways/:id/reservations
 * @description Crée une réservation pour un catway.
 */
router.post("/:id/reservations", createReservation);

/**
 * @route PUT /catways/:id/reservations/:idReservation
 * @description Modifie une réservation précise.
 */
router.put("/:id/reservations/:idReservation", updateReservation);

/**
 * @route DELETE /catways/:id/reservations/:idReservation
 * @description Supprime une réservation précise.
 */
router.delete(
  "/:id/reservations/:idReservation",
  deleteReservation
);

module.exports = router;