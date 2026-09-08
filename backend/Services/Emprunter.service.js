/** @format */

const db = require("../Config/db");

const AddEmprunter = async (
  date_emprunt,
  date_retour,
  livre_code,
  tel_membre,
  userId,
) => {
  const [livres] = await db.execute("SELECT*FROM Livres WHERE code_livre=?", [
    livre_code,
  ]);

  console.log(livres);


  if (livres.length === 0) {
    return {
      message: "Livre introuvable",
    };
  }

  if (livres[0].quantite === 0) {
    console.log(livres[0]);
    console.log(livres[0].quantite);

    return {
      message: "Ce livre n'est pas disponible",
    };
  }

  const [resultat] = await db.execute(
    "INSERT INTO Emprunter(date_emprunt, date_retour, livre_code, tel_membre, user_id ) VALUES (?,?,?,?,?)",
    [date_emprunt, date_retour, livre_code, tel_membre, userId],
  );
  await db.execute("UPDATE Livres SET quantite=quantite-1 WHERE code_livre=?", [
    livre_code,
  ]);

  return resultat;
};

const Retourner = async (code_livre) => {

  const [retour] = await db.execute("SELECT*FROM Livres WHERE code_livre=?", [code_livre]);

  if (retour.length === 0) {
    return {
      message: "Livre introuvable"
    }
  }
  await db.execute("UPDATE Livres SET quantite=quantite+1 WHERE code_livre=?", [code_livre]);
  return;
}
module.exports = { AddEmprunter, Retourner };
