/** @format */

const express = require("express");
const router = express.Router();

const { AjouterEmprunter } = require("../Controller/emprunter.controller");
const verifyToken = require("../middlewares/verifyToken");

router.post("/emprunter", verifyToken, AjouterEmprunter);

module.exports = router;
