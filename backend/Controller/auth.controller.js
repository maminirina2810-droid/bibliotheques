/** @format */

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");

const db = require("../Config/db");

const Register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { nom, email, role, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    db.query(
      "INSERT INTO users (nom, email, role, password) VALUES (?, ?, ?, ?)",
      [nom, email, role, hashedPassword],
      (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json({
            success: false,
            message: "Erreur lors de l'enregistrement de l'utilisateur",
          });
        }
        res.status(201).json({
          success: true,
          message: "Utilisateur enregistré avec succès",
        });
      },
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de l'enregistrement de l'utilisateur",
    });
  }
};

const Login = async (req, res) => {
  const { email, password } = req.body;

  try {
    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, results) => {
        if (err) {
          return next(err);
        }

        if (results.length === 0) {
          return res.status(401).json({
            success: false,
            message: "Email introuvable",
          });
        }

        const user = results[0];
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
          return res.status(401).json({
            success: false,
            message: "Mot de passe incorrect",
          });
        }

        const token = jwt.sign(
          {
            id: user.id,
            nom: user.nom,
            email: user.email,
          },
          "SECRET_KEY",
          {
            expiresIn: "1h",
          },
        );

        res.status(200).json({
          success: true,
          message: "Connexion réussie",
          token: token,
        });
      },
    );
  } catch (error) {
    return next(error);
  }
};

module.exports = { Register, Login };
