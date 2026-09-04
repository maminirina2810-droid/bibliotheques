/** @format */

const pool = require("../Config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const Register = async (nom, email, role, password) => {
  const [existEmail] = await pool.execute("SELECT*FROM users WHERE email=?", [
    email,
  ]);

  if (existEmail.length > 0) {
    throw new Error("Email déjà utilisé");
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const [users] = await pool.execute(
    "INSERT INTO users (nom, email, role, password) VALUES (?,?,?,?)",
    [nom, email, role, hashPassword],
  );

  return users;
};

const Login = async (email, password) => {
  const [emailExist] = await pool.execute("SELECT*FROM users WHERE email=?", [
    email,
  ]);

  if (emailExist.length === 0) {
    throw new Error("Utilisateur non trouvé");
  }
  const user = emailExist[0];

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Mot de passe incorrect");
  }

  const token = jwt.sign(
    {
      id: user.id,
      nom: user.nom,
      email: user.email,
      role: user.role,
    },
    "SECRET_KEY",
    {
      expiresIn: "1h",
    },
  );
  return {
    id: user.id,
    nom: user.nom,
    email: user.email,
    role: user.role,
    token: token,
  };
};
module.exports = { Register, Login };
