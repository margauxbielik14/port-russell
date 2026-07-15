const express = require("express");

const {
  getAllUsers,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const router = express.Router();

/**
 * @route GET /users
 * @description Récupère tous les utilisateurs.
 */
router.get("/", getAllUsers);

/**
 * @route POST /users
 * @description Crée un nouvel utilisateur.
 */
router.post("/", createUser);

/**
 * @route PUT /users/:email
 * @description Modifie un utilisateur à partir de son email.
 */
router.put("/:email", updateUser);

/**
 * @route GET /users/:email
 * @description Récupère un utilisateur à partir de son email.
 */
router.get("/:email", getUserByEmail);

/**
 * @route DELETE /users/:email
 * @description Supprime un utilisateur à partir de son email.
 */
router.delete("/:email", deleteUser);



module.exports = router;