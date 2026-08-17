/** @format */

const express = require("express");
const router = express.Router();
const { Register, Login } = require("../Controller/auth.controller");
const { registerValidation } = require("../Validation/auth.validation");
const verifyToken = require("../middlewares/verifyToken");

router.post("/register", registerValidation, Register);
router.post("/login", Login);
router.get("/profile", verifyToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Vous êtes connecté",
    data: req.user,
  });
});

module.exports = router;
