/** @format */
const db = require("../Config/db");

const AddCategory = async (req, res, next) => {
  const { nom } = req.body;

  try {
    db.query(
      "INSERT INTO Categories (nom) VALUES (?)",
      [nom],
      (err, result) => {
        if (err) {
          return next(err);
        }
        res.status(201).json({
          success: true,
          message: "Vous avez ajouté une nouvelle catégorie ",
        });
      },
    );
  } catch (err) {
    next(err);
  }
};

const GetAllCategories = async (req, res, next) => {
  try {
    db.query("SELECT * FROM Categories", (err, results) => {
      if (err) {
        return next(err);
      } else {
        res.status(200).json({
          success: true,
          data: results,
        });
      }
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { AddCategory, GetAllCategories };
