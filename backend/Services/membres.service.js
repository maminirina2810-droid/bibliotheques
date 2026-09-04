/** @format */

const pool = require("../Config/db");

const AddMembres = async (
  matricule,
  nom,
  prenom,
  telephone,
  addresse,
  userId,
) => {
  const [resultat] = await pool.execute(
    "INSERT INTO Membres(matricule,nom,prenom, telephone, addresse,user_id) VALUES(?,?,?,?,?,?)",
    [matricule, nom, prenom, telephone, addresse, userId],
  );
  return resultat;
};

const AfficherMembres = async (userId) => {
  const [membres] = await pool.execute("SELECT*FROM Membres WHERE user_id=?", [
    userId,
  ]);
  return membres;
};

module.exports = { AddMembres };
