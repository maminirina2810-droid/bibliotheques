/** @format */

const service = require("../Services/categories.service");

const AddCategories = async (req, res, next) => {
  const { nom } = req.body;
  try {
    const resultat = await service.AddCategories(nom);

    res.status(201).json({
      success: true,
      message: "Vous avez ajouté une catégories",
    });
  } catch (error) {
    next(error);
  }
};

const AfficherCategories = async (req, res, next) => {
  try {
    const categories = await service.getAllCategories();
    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

const AfficherByIdCategories = async (req, res, next) => {
  const { id } = req.params;
  try {
    const [categoriesId] = await service.getByIdCategories(id);
    res.status(200).json({
      success: true,
      data: categoriesId,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { AddCategories, AfficherCategories, AfficherByIdCategories };
