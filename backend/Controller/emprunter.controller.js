/** @format */

const db = require("../Config/db");

const AddEmprunter = (req, res, next) => {
  const { date_emprunt, date_retour, livre_code, tel_membre } = req.body;

  try {
    const userId = req.user.id;

    db.query(
      "SELECT quantite FROM Livres WHERE code_livre=?",
      [livre_code],
      (err, result) => {
        if (err) return next(err);

        if (result.length === 0) {
          return res.status(404).json({
            success: false,
            message: "Livre introuvable",
          });
        }

        if (result[0].quantite <= 0) {
          return res.status(400).json({
            success: false,
            message: "Livre indisponible",
          });
        }

        db.query(
          "SELECT*FROM Membres WHERE telephone=?",
          [tel_membre],
          (err, resultat) => {
            if (err) {
              return next(err);
            }

            if (resultat.length === 0) {
              return res.status(404).json({
                success: false,
                message: "Vous n'êtes pas un membres!",
              });
            }
            db.query(
              `INSERT INTO Emprunter
          (date_emprunt, date_retour, livre_code, tel_membre, user_id)
          VALUES (?, ?, ?, ?, ?)`,
              [date_emprunt, date_retour, livre_code, tel_membre, userId],
              (err) => {
                if (err) return next(err);

                db.query(
                  "UPDATE Livres SET quantite = quantite - 1 WHERE code_livre=?",
                  [livre_code],
                  (err) => {
                    if (err) return next(err);

                    res.status(201).json({
                      success: true,
                      message: "Emprunt ajouté avec succès",
                    });
                  },
                );
              },
            );
          },
        );
      },
    );
  } catch (error) {
    next(error);
  }
};

const GetEmprunter = (req, res, next) => {
  const userId = req.user.id; // Assuming the user ID is stored in req.user.id after token verification
  try {
    db.query(
      "SELECT * FROM emprunter WHERE user_id = ?",
      [userId],
      (err, result) => {
        if (err) {
          return next(err);
        }
        res.status(200).json({
          success: true,
          data: result,
        });
      },
    );
  } catch (error) {
    next(error);
  }
};

const RetourLivres = async (req, res, next) => {
  try {
    const { id } = req.params;

    db.query(
      "SELECT livre_code FROM Emprunter WHERE id=?",
      [id],
      (err, resultat) => {
        if (err) {
          return next(err);
        }
        if (resultat.length === 0) {
          return res.status(404).json({
            success: false,
            message: "Emprunt introuvable",
          });
        }

        const codeLivre = resultat[0].livre_code;

        db.query(
          "UPDATE Emprunter SET date_retour_reelle = CURDATE() WHERE id=?",
          [id],
          (err) => {
            if (err) return next(err);

            db.query(
              "UPDATE Livres  SET quantite=quantite+1 WHERE code_livre=?",
              [codeLivre],
              (err) => {
                if (err) {
                  return next(err);
                }
                res.status(200).json({
                  success: true,
                  message: "Livre retourné avec succès",
                });
              },
            );
          },
        );
      },
    );
  } catch (error) {
    next(error);
  }
};

module.exports = { AddEmprunter, GetEmprunter, RetourLivres };
