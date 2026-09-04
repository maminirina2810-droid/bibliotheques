/** @format */
const express = require("express");
const router = express.Router();

const {
  AddLivres,
  AfficherLivres,
} = require("../Controller/Livres.controller");
const verifyToken = require("../middlewares/verifyToken");

router.post("/livres", verifyToken, AddLivres);
router.get("/livres", verifyToken, AfficherLivres);

module.exports = router;
