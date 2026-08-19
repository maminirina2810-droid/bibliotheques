/** @format */

const express = require("express");
const router = express.Router();

const { GetMembres, AddMembres } = require("../Controller/membre.controller");
const verifyToken = require("../middlewares/verifyToken");

router.get("/membres", verifyToken, GetMembres);
router.post("/membres", verifyToken, AddMembres);

module.exports = router;
