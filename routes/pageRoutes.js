const express = require("express");

const {
  showCatwaysPage,
  createCatwayFromPage,
  showReservationsPage,
  showUsersPage,
  showEditCatwayPage,
  updateCatwayFromPage,
  deleteCatwayFromPage,
  createReservationFromPage,
  showEditReservationPage,
  updateReservationFromPage,
  deleteReservationFromPage,
  createUserFromPage,
  showEditUserPage,
  updateUserFromPage,
  deleteUserFromPage,
} = require("../controllers/pageController");

const requireAuth = require("../middlewares/authMiddleware");

const router = express.Router();

/**
 * @route GET /catways-management
 * @description Affiche la page de gestion des catways.
 */
router.get(
  "/catways-management",
  requireAuth,
  showCatwaysPage
);

/**
 * @route POST /catways-management
 * @description Crée un catway depuis l'interface.
 */
router.post(
  "/catways-management",
  requireAuth,
  createCatwayFromPage
);

/**
 * @route GET /reservations-management
 * @description Affiche la page de gestion des réservations.
 */
router.get(
  "/reservations-management",
  requireAuth,
  showReservationsPage
);

/**
 * @route GET /users-management
 * @description Affiche la page de gestion des utilisateurs.
 */
router.get(
  "/users-management",
  requireAuth,
  showUsersPage
);

/**
 * @route GET /catways-management/:id
 * @description Affiche le formulaire de modification d'un catway.
 */
router.get(
  "/catways-management/:id",
  requireAuth,
  showEditCatwayPage
);

/**
 * @route POST /catways-management/:id
 * @description Modifie l'état d'un catway.
 */
router.post(
  "/catways-management/:id",
  requireAuth,
  updateCatwayFromPage
);

/**
 * @route POST /catways-management/:id/delete
 * @description Supprime un catway.
 */
router.post(
  "/catways-management/:id/delete",
  requireAuth,
  deleteCatwayFromPage
);

/**
 * @route POST /reservations-management
 * @description Crée une réservation depuis l'interface.
 */
router.post(
  "/reservations-management",
  requireAuth,
  createReservationFromPage
);

/**
 * @route GET /reservations-management/:idReservation
 * @description Affiche le formulaire de modification.
 */
router.get(
  "/reservations-management/:idReservation",
  requireAuth,
  showEditReservationPage
);

/**
 * @route POST /reservations-management/:idReservation
 * @description Modifie une réservation.
 */
router.post(
  "/reservations-management/:idReservation",
  requireAuth,
  updateReservationFromPage
);

/**
 * @route POST /reservations-management/:idReservation/delete
 * @description Supprime une réservation.
 */
router.post(
  "/reservations-management/:idReservation/delete",
  requireAuth,
  deleteReservationFromPage
);

/**
 * @route POST /users-management
 * @description Crée un utilisateur depuis l'interface.
 */
router.post(
  "/users-management",
  requireAuth,
  createUserFromPage
);

/**
 * @route GET /users-management/:idUser
 * @description Affiche le formulaire de modification.
 */
router.get(
  "/users-management/:idUser",
  requireAuth,
  showEditUserPage
);

/**
 * @route POST /users-management/:idUser
 * @description Modifie un utilisateur.
 */
router.post(
  "/users-management/:idUser",
  requireAuth,
  updateUserFromPage
);

/**
 * @route POST /users-management/:idUser/delete
 * @description Supprime un utilisateur.
 */
router.post(
  "/users-management/:idUser/delete",
  requireAuth,
  deleteUserFromPage
);

module.exports = router;