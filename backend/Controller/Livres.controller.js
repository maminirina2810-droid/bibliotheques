/** @format */
/** @format */

const service = require("../Services/Livres.service");

const AddLivres = async (req, res, next) => {
  const userId = req.user.id;
  const { code_livre, titre, quantite, categories_id, auteur } = req.body;

  try {
    const resultat = await service.AddLivres(
      code_livre,
      titre,
      quantite,
      userId,
      categories_id,
      auteur,
    );

    res.status(201).json({
      success: true,
      message: "Vous avez ajouté un livres",
    });
  } catch (error) {
    next(error);
  }
};

const AfficherLivres = async (req, res, next) => {
  const userId = req.user.id;

  try {
    const Livres = await service.getLivres(userId);

    if (Livres.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Aucune livres",
      });
    }
    return res.status(200).json({
      success: true,
      data: Livres,
    });
  } catch (error) {
    next(error);
  }
};
module.exports = { AddLivres, AfficherLivres };
