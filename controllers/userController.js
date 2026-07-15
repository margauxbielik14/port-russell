const User = require("../models/User");
const bcrypt = require("bcrypt");

/**
 * Récupère la liste de tous les utilisateurs.
 *
 * Le mot de passe est volontairement exclu des résultats.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getAllUsers(req, res) {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ username: 1 });

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des utilisateurs.",
      error: error.message,
    });
  }
}

/**
 * Récupère un utilisateur à partir de son adresse email.
 *
 * Le mot de passe est volontairement exclu du résultat.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function getUserByEmail(req, res) {
  try {
    const email = req.params.email.toLowerCase();

    const user = await User.findOne({ email }).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "Utilisateur introuvable.",
      });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération de l'utilisateur.",
      error: error.message,
    });
  }
}

/**
 * Crée un nouvel utilisateur.
 *
 * Le mot de passe est chiffré avant l'enregistrement.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function createUser(req, res) {
  try {
    const { username, email, password } = req.body;

    const normalizedEmail = email.toLowerCase();

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        message: "Cette adresse email est déjà utilisée.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email: normalizedEmail,
      password: hashedPassword,
    });

    await user.save();

    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  } catch (error) {
    res.status(400).json({
      message: "Erreur lors de la création de l'utilisateur.",
      error: error.message,
    });
  }
}

/**
 * Modifie les informations d'un utilisateur.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function updateUser(req, res) {
  try {
    const currentEmail = req.params.email.toLowerCase();
    const { username, email, password } = req.body;

    const user = await User.findOne({ email: currentEmail });

    if (!user) {
      return res.status(404).json({
        message: "Utilisateur introuvable.",
      });
    }

    if (email && email.toLowerCase() !== currentEmail) {
      const normalizedEmail = email.toLowerCase();

      const existingUser = await User.findOne({ email: normalizedEmail });

      if (existingUser) {
        return res.status(409).json({
          message: "Cette adresse email est déjà utilisée.",
        });
      }

      user.email = normalizedEmail;
    }

    if (username) {
      user.username = username;
    }

    if (password) {
      user.password = await bcrypt.hash(password, 10);
    }

    await user.save();

    res.status(200).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  } catch (error) {
    res.status(400).json({
      message: "Erreur lors de la modification de l'utilisateur.",
      error: error.message,
    });
  }
}

/**
 * Supprime un utilisateur à partir de son adresse email.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function deleteUser(req, res) {
  try {
    const email = req.params.email.toLowerCase();

    const user = await User.findOneAndDelete({ email });

    if (!user) {
      return res.status(404).json({
        message: "Utilisateur introuvable.",
      });
    }

    res.status(200).json({
      message: "Utilisateur supprimé avec succès.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la suppression de l'utilisateur.",
      error: error.message,
    });
  }
}

module.exports = {
  getAllUsers,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser,
};