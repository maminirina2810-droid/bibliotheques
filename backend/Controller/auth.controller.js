/** @format */
const authService = require("../Services/auth.service");

const Register = async (req, res, next) => {
  const { nom, email, role, password } = req.body;

  try {
    const resultat = await authService.Register(nom, email, role, password);

    return res.status(201).json({
      success: true,
      message: "Utilisateur créé avec succès",
    });
  } catch (error) {
    next(error);
  }
};
const Login = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const result = await authService.Login(email, password);

    return res.status(200).json({
      success: true,
      message: "Connexion réussie",
      token: result.token,
    });
  } catch (error) {
    next(error);
  }
};
module.exports = { Login, Register };
