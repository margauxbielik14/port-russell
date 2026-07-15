const express = require("express");
const {
  login,
  logout,
} = require("../controllers/authController");

const router = express.Router();

/**
 * @route POST /login
 * @description Connecte un utilisateur.
 */
router.post("/login", login);

/**
 * @route GET /logout
 * @description Déconnecte l'utilisateur.
 */
router.get("/logout", logout);

module.exports = router;