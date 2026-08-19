/** @format */

const db = require("../Config/db");
const AddMembres = async (req, res, next) => {
  const { matricule, nom, prenom, telephone, addresse } = req.body;

  const userId = req.user.id; // Assuming the user ID is stored in req.user.id after token verification

  try {
    db.query(
      "INSERT INTO Membres (matricule,nom, prenom, telephone, addresse, user_id) VALUES (?, ?, ?, ?, ?,?)",
      [matricule, nom, prenom, telephone, addresse, userId],
      (err, result) => {
        if (err) {
          console.error("Erreur lors de l'ajout du membre :", err);
          return res
            .status(500)
            .json({ error: "Veuillez saisir tous les champs" });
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
  const userId = req.user.id;

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const offset = (page - 1) * limit;
  try {
    db.query(
      "SELECT * FROM Membres WHERE user_id = ? limit ? offset ?",
      [userId, limit, offset],
      (err, result) => {
        if (err) {
          return next(err);
        }

        const countSql =
          "SELECT COUNT(*) As total FROM Membres WHERE user_id=?";

        db.query(countSql, [userId], (err, countresultat) => {
          if (err) {
            next(err);
          }
          const total = countresultat[0].total;

          res.status(200).json({
            success: true,
            data: result,
            total,
            page,
            limit,
            totalPage: Math.ceil(total / limit),
          });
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
