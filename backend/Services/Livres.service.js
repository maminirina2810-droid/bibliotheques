/** @format */

const db = require("../Config/db");

const AddLivres = async (
  code_livre,
  titre,
  quantite,
  userId,
  categories_id,
  auteur,
) => {
  const [livres] = await db.execute(
    "INSERT INTO Livres(code_livre, titre, quantite, user_id, categories_id, auteur)  VALUES(?,?,?,?,?,?)",
    [code_livre, titre, quantite, userId, categories_id, auteur],
  );

  return livres;
};

const getLivres = async (userId) => {
  const sql =
    "SELECT l.code_livre, l.titre, l.quantite, l.auteur, c.nom FROM Livres l INNER JOIN Categories c on l.categories_id=c.id WHERE user_id=?";
  const [resultat] = await db.execute(sql, [userId]);

  return resultat;
};

module.exports = { getLivres, AddLivres };
