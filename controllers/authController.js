const bcrypt = require("bcrypt");
const User = require("../models/User");

/**
 * Connecte un utilisateur.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function login(req, res) {
  try {
    const { email, password } = req.body;

    const normalizedEmail = email.toLowerCase();

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect.",
      });
    }

    const passwordIsValid = await bcrypt.compare(password, user.password);

    if (!passwordIsValid) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect.",
      });
    }

    req.session.user = {
      username: user.username,
      email: user.email,
    };

    return res.redirect("/dashboard");
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la connexion.",
      error: error.message,
    });
  }
}

/**
 * Déconnecte l'utilisateur.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {void}
 */
function logout(req, res) {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        message: "Erreur lors de la déconnexion.",
      });
    }

    res.clearCookie("connect.sid");

    return res.redirect("/");
  });
}

module.exports = {
  login,
  logout,
};