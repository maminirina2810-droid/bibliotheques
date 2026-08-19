/** @format */

const express = require("express");
const router = express.Router();
const {
  AddEmprunter,
  GetEmprunter,
  RetourLivres,
} = require("../Controller/emprunter.controller");
const verifyToken = require("../middlewares/verifyToken");

router.post("/emprunter", verifyToken, AddEmprunter);
router.post("/emprunter/retour/:id", RetourLivres);
router.get("/emprunter", verifyToken, GetEmprunter);

module.exports = router;
