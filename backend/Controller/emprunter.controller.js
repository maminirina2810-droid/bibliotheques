/** @format */

const serviceEmprunter = require("../Services/Emprunter.service");

const AjouterEmprunter = async (req, res, next) => {
  const {
    date_emprunt,
    date_retour,
    livre_code,
    tel_membre,
    date_retour_reelle,
  } = req.body;
  const userId = req.user.id;

  try {
    const emprunter = await serviceEmprunter.AddEmprunter(
      date_emprunt,
      date_retour,
      livre_code,
      tel_membre,
      userId,
    );

    if (emprunter?.message) {
      return res.status(400).json({
        success: false,
        message: emprunter.message
      })
    }

    return res.status(200).json({
      success: true,
      message: "Vous avez emprunter un livre",
    });
  } catch (error) {
    next(error);
  }
};

const RetourLivres = async (req, res, next) => {
  const { livre_code } = req.body;

  try {
    const resultat = await serviceEmprunter.Retourner(livre_code);

    if (resultat?.message) {
      return res.status(400).json({
        success: false,
        message: resultat.message
      })
    }

    return res.status(200).json({
      success: true,
      message: "Vous avez retourné un livre"
    })
  } catch (error) {
    next(error)
  }
}
module.exports = { AjouterEmprunter };
