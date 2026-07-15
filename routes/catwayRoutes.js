const express = require("express");
const {
  getAllCatways,
  getCatwayByNumber,
  createCatway,
  updateCatway,
  deleteCatway,
} = require("../controllers/catwayController");

const router = express.Router();

/**
 * @route GET /catways
 * @description Récupère tous les catways.
 */
router.get("/", getAllCatways);

/**
 * @route GET /catways/:id
 * @description Récupère un catway à partir de son numéro.
 */
router.get("/:id", getCatwayByNumber);

/**
 * @route POST /catways
 * @description Crée un nouveau catway.
 */
router.post("/", createCatway);

/**
 * @route PUT /catways/:id
 * @description Modifie l'état d'un catway.
 */
router.put("/:id", updateCatway);

/**
 * @route DELETE /catways/:id
 * @description Supprime un catway à partir de son numéro.
 */
router.delete("/:id", deleteCatway);

module.exports = router;