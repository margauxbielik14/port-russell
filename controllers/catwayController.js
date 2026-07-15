const Catway = require("../models/Catway");

/**
 * Récupère la liste de tous les catways.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getAllCatways(req, res) {
  try {
    const catways = await Catway.find().sort({ catwayNumber: 1 });

    res.status(200).json(catways);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des catways.",
      error: error.message,
    });
  }
}

/**
 * Récupère un catway à partir de son numéro.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getCatwayByNumber(req, res) {
  try {
    const catwayNumber = Number(req.params.id);

    const catway = await Catway.findOne({ catwayNumber });

    if (!catway) {
      return res.status(404).json({
        message: "Catway introuvable.",
      });
    }

    res.status(200).json(catway);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération du catway.",
      error: error.message,
    });
  }
}

/**
 * Crée un nouveau catway.
 *
 * @param {Object} req
 * @param {Object} res
 */
async function createCatway(req, res) {
  try {
    const { catwayNumber, catwayType, catwayState } = req.body;

    const catway = new Catway({
      catwayNumber,
      catwayType,
      catwayState,
    });

    await catway.save();

    res.status(201).json(catway);
  } catch (error) {
    res.status(400).json({
      message: "Erreur lors de la création du catway.",
      error: error.message,
    });
  }
}

/**
 * Modifie uniquement l'état d'un catway.
 *
 * @param {Object} req
 * @param {Object} res
 */
async function updateCatway(req, res) {
  try {
    const catwayNumber = Number(req.params.id);

    const catway = await Catway.findOne({ catwayNumber });

    if (!catway) {
      return res.status(404).json({
        message: "Catway introuvable.",
      });
    }

    catway.catwayState = req.body.catwayState;

    await catway.save();

    res.status(200).json(catway);

  } catch (error) {
    res.status(400).json({
      message: "Erreur lors de la modification du catway.",
      error: error.message,
    });
  }
}

/**
 * Supprime un catway à partir de son numéro.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function deleteCatway(req, res) {
  try {
    const catwayNumber = Number(req.params.id);

    const catway = await Catway.findOneAndDelete({ catwayNumber });

    if (!catway) {
      return res.status(404).json({
        message: "Catway introuvable.",
      });
    }

    res.status(200).json({
      message: "Catway supprimé avec succès.",
      catway,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la suppression du catway.",
      error: error.message,
    });
  }
}

module.exports = {
  getAllCatways,
  getCatwayByNumber,
  createCatway,
  updateCatway,
  deleteCatway,
};