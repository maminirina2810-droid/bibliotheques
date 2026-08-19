/** @format */

const db = require("../Config/db");

const AddLivres = async (req, res, next) => {
  const { code_livre, titre, quantite, user_id, categories_id, auteur } =
    req.body;

  const userId = req.user.id;

  try {
    db.query(
      "INSERT INTO Livres (code_livre, titre, quantite, user_id, categories_id, auteur) VALUES (?, ?, ?, ?, ?, ?)",
      [code_livre, titre, quantite, userId, categories_id, auteur],
      (err, result) => {
        if (err) {
          console.error("Erreur lors de l'ajout du livre :", err);
          return res
            .status(500)
            .json({ error: "Erreur lors de l'ajout du livre" });
        }
        res.status(201).json({
          success: true,
          message: "Livre ajouté avec succès",
          data: result,
        });
      },
    );
  } catch (error) {
    next(error);
  }
};

const GetLivres = async (req, res, next) => {
  const userId = req.user.id;

  try {
    db.query(
      "SELECT * FROM Livre WHERE user_id = ?",
      [userId],
      (err, result) => {
        if (err) {
          return next(err);
        }
        res.status(200).json({
          success: true,
          message: "Livres récupérés avec succès",
          data: result,
        });
      },
    );
  } catch (error) {
    next(error);
  }
};
module.exports = {
  AddLivres,
  GetLivres,
};
