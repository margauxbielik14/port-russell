const Catway = require("../models/Catway");
const Reservation = require("../models/Reservation");
const User = require("../models/User");
const bcrypt = require("bcrypt");

/**
 * Affiche la page de gestion des catways.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function showCatwaysPage(req, res) {
  try {
    const catways = await Catway.find().sort({
      catwayNumber: 1,
    });

    res.render("catways", {
      user: req.session.user,
      catways,
    });
  } catch (error) {
    res.status(500).send(
      "Erreur lors du chargement de la page des catways."
    );
  }
}

/**
 * Crée un catway depuis le formulaire de l'interface.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function createCatwayFromPage(req, res) {
  try {
    const { catwayNumber, catwayType, catwayState } = req.body;

    const existingCatway = await Catway.findOne({
      catwayNumber: Number(catwayNumber),
    });

    if (existingCatway) {
      return res.status(409).send(
        "Un catway portant ce numéro existe déjà."
      );
    }

    const catway = new Catway({
      catwayNumber: Number(catwayNumber),
      catwayType,
      catwayState,
    });

    await catway.save();

    return res.redirect("/catways-management");
  } catch (error) {
    return res.status(400).send(
      "Erreur lors de la création du catway."
    );
  }
}

/**
 * Affiche la page de gestion des réservations.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function showReservationsPage(req, res) {
  try {
    const reservations = await Reservation.find().sort({
      startDate: 1,
    });

    const catways = await Catway.find().sort({
      catwayNumber: 1,
    });

    res.render("reservations", {
      user: req.session.user,
      reservations,
      catways,
    });
  } catch (error) {
    res.status(500).send(
      "Erreur lors du chargement de la page des réservations."
    );
  }
}

/**
 * Affiche la page de gestion des utilisateurs.
 *
 * @param {Object} req
 * @param {Object} res
 */
async function showUsersPage(req, res) {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ username: 1 });

    res.render("users", {
      user: req.session.user,
      users,
    });

  } catch (error) {
    res.status(500).send(
      "Erreur lors du chargement de la page des utilisateurs."
    );
  }
}

/**
 * Affiche le formulaire de modification d'un catway.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function showEditCatwayPage(req, res) {
  try {
    const catwayNumber = Number(req.params.id);

    const catway = await Catway.findOne({
      catwayNumber,
    });

    if (!catway) {
      return res.status(404).send("Catway introuvable.");
    }

    res.render("edit-catway", {
      user: req.session.user,
      catway,
    });
  } catch (error) {
    res.status(500).send(
      "Erreur lors du chargement du formulaire de modification."
    );
  }
}

/**
 * Modifie l'état d'un catway depuis le formulaire.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function updateCatwayFromPage(req, res) {
  try {
    const catwayNumber = Number(req.params.id);

    await Catway.findOneAndUpdate(
      { catwayNumber },
      {
        catwayState: req.body.catwayState,
      }
    );

    res.redirect("/catways-management");

  } catch (error) {
    res.status(500).send(
      "Erreur lors de la modification du catway."
    );
  }
}

/**
 * Supprime un catway depuis la page de gestion.
 *
 * @param {Object} req
 * @param {Object} res
 */
async function deleteCatwayFromPage(req, res) {
  try {
    const catwayNumber = Number(req.params.id);

    await Catway.findOneAndDelete({
      catwayNumber,
    });

    res.redirect("/catways-management");

  } catch (error) {
    res.status(500).send(
      "Erreur lors de la suppression du catway."
    );
  }
}

/**
 * Crée une réservation depuis la page de gestion.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function createReservationFromPage(req, res) {
  try {
    const {
      catwayNumber,
      clientName,
      boatName,
      startDate,
      endDate,
    } = req.body;

    const selectedCatwayNumber = Number(catwayNumber);

    const catway = await Catway.findOne({
      catwayNumber: selectedCatwayNumber,
    });

    if (!catway) {
      return res.status(404).send("Catway introuvable.");
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {
      return res.status(400).send("Les dates sont invalides.");
    }

    if (end <= start) {
      return res.status(400).send(
        "La date de fin doit être postérieure à la date de début."
      );
    }

    const reservation = new Reservation({
      catwayNumber: selectedCatwayNumber,
      clientName,
      boatName,
      startDate: start,
      endDate: end,
    });

    await reservation.save();

    return res.redirect("/reservations-management");
  } catch (error) {
    return res.status(400).send(
      "Erreur lors de la création de la réservation."
    );
  }
}

/**
 * Affiche le formulaire de modification d'une réservation.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function showEditReservationPage(req, res) {
  try {
    const reservation = await Reservation.findById(
      req.params.idReservation
    );

    if (!reservation) {
      return res.status(404).send("Réservation introuvable.");
    }

    const catways = await Catway.find().sort({
      catwayNumber: 1,
    });

    return res.render("edit-reservation", {
      user: req.session.user,
      reservation,
      catways,
    });
  } catch (error) {
    return res.status(500).send(
      "Erreur lors du chargement du formulaire de modification."
    );
  }
}

/**
 * Modifie une réservation depuis la page de gestion.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function updateReservationFromPage(req, res) {
  try {
    const {
      catwayNumber,
      clientName,
      boatName,
      startDate,
      endDate,
    } = req.body;

    const selectedCatwayNumber = Number(catwayNumber);

    const catway = await Catway.findOne({
      catwayNumber: selectedCatwayNumber,
    });

    if (!catway) {
      return res.status(404).send("Catway introuvable.");
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {
      return res.status(400).send("Les dates sont invalides.");
    }

    if (end <= start) {
      return res.status(400).send(
        "La date de fin doit être postérieure à la date de début."
      );
    }

    const reservation = await Reservation.findById(
      req.params.idReservation
    );

    if (!reservation) {
      return res.status(404).send("Réservation introuvable.");
    }

    reservation.catwayNumber = selectedCatwayNumber;
    reservation.clientName = clientName;
    reservation.boatName = boatName;
    reservation.startDate = start;
    reservation.endDate = end;

    await reservation.save();

    return res.redirect("/reservations-management");
  } catch (error) {
    return res.status(400).send(
      "Erreur lors de la modification de la réservation."
    );
  }
}

/**
 * Supprime une réservation depuis la page de gestion.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function deleteReservationFromPage(req, res) {
  try {
    const reservation = await Reservation.findByIdAndDelete(
      req.params.idReservation
    );

    if (!reservation) {
      return res.status(404).send("Réservation introuvable.");
    }

    return res.redirect("/reservations-management");
  } catch (error) {
    return res.status(500).send(
      "Erreur lors de la suppression de la réservation."
    );
  }
}

/**
 * Crée un utilisateur depuis la page de gestion.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function createUserFromPage(req, res) {
  try {
    const { username, email, password } = req.body;
    const normalizedEmail = email.toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).send(
        "Cette adresse email est déjà utilisée."
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email: normalizedEmail,
      password: hashedPassword,
    });

    await user.save();

    return res.redirect("/users-management");
  } catch (error) {
    return res.status(400).send(
      "Erreur lors de la création de l'utilisateur."
    );
  }
}

/**
 * Affiche le formulaire de modification d'un utilisateur.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function showEditUserPage(req, res) {
  try {
    const userToEdit = await User.findById(
      req.params.idUser
    ).select("-password");

    if (!userToEdit) {
      return res.status(404).send(
        "Utilisateur introuvable."
      );
    }

    return res.render("edit-user", {
      user: req.session.user,
      userToEdit,
    });
  } catch (error) {
    return res.status(500).send(
      "Erreur lors du chargement du formulaire."
    );
  }
}

/**
 * Modifie un utilisateur depuis la page de gestion.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function updateUserFromPage(req, res) {
  try {
    const { username, email, password } = req.body;
    const normalizedEmail = email.toLowerCase();

    const userToEdit = await User.findById(
      req.params.idUser
    );

    if (!userToEdit) {
      return res.status(404).send(
        "Utilisateur introuvable."
      );
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
      _id: { $ne: userToEdit._id },
    });

    if (existingUser) {
      return res.status(409).send(
        "Cette adresse email est déjà utilisée."
      );
    }

    userToEdit.username = username;
    userToEdit.email = normalizedEmail;

    if (password) {
      userToEdit.password = await bcrypt.hash(password, 10);
    }

    await userToEdit.save();

    return res.redirect("/users-management");
  } catch (error) {
    return res.status(400).send(
      "Erreur lors de la modification de l'utilisateur."
    );
  }
}

/**
 * Supprime un utilisateur depuis la page de gestion.
 *
 * @param {Object} req - Requête Express.
 * @param {Object} res - Réponse Express.
 * @returns {Promise<void>}
 */
async function deleteUserFromPage(req, res) {
  try {
    const userToDelete = await User.findById(
      req.params.idUser
    );

    if (!userToDelete) {
      return res.status(404).send(
        "Utilisateur introuvable."
      );
    }

    if (userToDelete.email === req.session.user.email) {
      return res.status(400).send(
        "Vous ne pouvez pas supprimer votre propre compte."
      );
    }

    await userToDelete.deleteOne();

    return res.redirect("/users-management");
  } catch (error) {
    return res.status(500).send(
      "Erreur lors de la suppression de l'utilisateur."
    );
  }
}

module.exports = {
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
};