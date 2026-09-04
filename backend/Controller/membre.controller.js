/** @format */
const service = require("../Services/membres.service");

const AddMembres = async (req, res, next) => {
  const { matricule, nom, prenom, telephone, addresse } = req.body;
  const userId = req.user.id;

  try {
    const resultat = await service.AddMembres(
      matricule,
      nom,
      prenom,
      telephone,
      addresse,
      userId,
    );
    return res.status(201).json({
      success: true,
      message: "Membre ajouté avec succès",
      data: resultat,
    });
  } catch (error) {
    next(error);
  }
};

const AfficherMembres = async (req, res, next) => {
  const userId = req.user.id;

  try {
    const membres = await service.AfficherMembres(userId);
    if (!membres) {
      return res.status(404).json({
        success: false,
        message: "Aucune membres",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Membres récupérés avec succès",
      data: membres,
    });
  } catch (error) {
    next(error);
  }
};
module.exports = { AddMembres, AfficherMembres };
