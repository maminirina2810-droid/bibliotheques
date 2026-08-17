/** @format */

const express = require("express");
const router = express.Router();
const verifyToken = require("../middlewares/verifyToken");
const { AddLivres, GetLivres } = require("../Controller/livres.controller");

router.post("/livre", verifyToken, AddLivres);
router.get("/livre", verifyToken, GetLivres);

module.exports = router;
