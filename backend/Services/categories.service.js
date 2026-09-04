/** @format */

const pool = require("../Config/db");

const AddCategories = async (nom) => {
  const [resultat] = await pool.execute(
    "INSERT INTO Categories (nom) VALUES (?)",
    [nom],
  );
  return resultat;
};

const getAllCategories = async () => {
  const [categories] = await pool.execute("SELECT * FROM Categories");
  return categories;
};

const getByIdCategories = async (id) => {
  const [categoriesid] = await pool.execute(
    "SELECT * FROM Categories WHERE id=?",
    [id],
  );
  return categoriesid;
};

module.exports = {
  AddCategories,
  getAllCategories,
  getByIdCategories,
};
