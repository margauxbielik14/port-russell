/**
 * Vérifie que l'utilisateur est connecté avant d'autoriser l'accès.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @param {Function} next - Fonction permettant de continuer vers la route.
 * @returns {void}
 */
function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({
      message: "Vous devez être connecté pour accéder à cette page.",
    });
  }

  next();
}

module.exports = requireAuth;