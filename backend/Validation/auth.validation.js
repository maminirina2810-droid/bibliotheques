/** @format */

const { body } = require("express-validator");

const registerValidation = [
  body("nom").notEmpty().withMessage("Le nom doit être saisi"),
  body("email").isEmail().withMessage("L'email doit être valide"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Le mot de passe doit contenir au moins 8 caractères"),
];
module.exports = { registerValidation };
