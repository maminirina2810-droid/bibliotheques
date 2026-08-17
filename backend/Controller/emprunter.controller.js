/** @format */

const db = require("../Config/db");

const AddEmprunter = (req, res, next) => {
  const { date_emprunt, date_retour, livre_code, tel_membre } = req.body;

  try {
    const userId = req.user.id; // Assuming the user ID is stored in req.user.id after token verification
    db.query(
      "INSERT INTO emprunter (date_emprunt, date_retour, livre_code, tel_membre, user_id) VALUES (?, ?, ?, ?, ?)",
      [date_emprunt, date_retour, livre_code, tel_membre, userId],
      (err, result) => {
        if (err) {
          return next(err);
        }
        res.status(201).json({
          success: true,
          message: "Emprunt ajouté avec succès",
        });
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

module.exports = { AddEmprunter, GetEmprunter };
