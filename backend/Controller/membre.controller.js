/** @format */

const db = require("../Config/db");
const AddMembres = async (req, res, next) => {
  const { nom, prenom, tel_membre, email, password } = req.body;

  const userId = req.user.id; // Assuming the user ID is stored in req.user.id after token verification

  try {
    db.query(
      "INSERT INTO membres (nom, prenom, telephone, addresse, user_id) VALUES (?, ?, ?, ?, ?)",
      [nom, prenom, telephone, addresse, userId],
      (err, result) => {
        if (err) {
          console.error("Erreur lors de l'ajout du membre :", err);
          return res
            .status(500)
            .json({ error: "Erreur lors de l'ajout du membre" });
        }
        res.status(201).json({
          success: true,
          message: "Membre ajouté avec succès",
          data: result,
        });
      },
    );
  } catch (error) {
    next(error);
  }
};

const GetMembres = async (req, res, next) => {
  const userId = req.user.id; // Assuming the user ID is stored in req.user.id after token verification
  try {
    db.query(
      "SELECT * FROM membres WHERE user_id = ?",
      [userId],
      (err, result) => {
        if (err) {
          return next(err);
        }
        res.status(200).json({
          success: true,
          message: "Membres récupérés avec succès",
          data: result,
        });
      },
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  AddMembres,
  GetMembres,
};
