/** @format */
const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/verifyToken");
const {
  AddMembres,
  AfficherMembres,
} = require("../Controller/membre.controller");

router.post("/membres", verifyToken, AddMembres);
router.get("/membres", verifyToken, AfficherMembres);

module.exports = router;
