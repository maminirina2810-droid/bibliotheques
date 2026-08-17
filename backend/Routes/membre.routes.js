/** @format */

const express = require("express");
const router = express.Router();

const { GetMembres, AddMembres } = require("../Controller/membre.controller");

router.get("/membres", GetMembres);
router.post("/membres", AddMembres);

module.exports = router;
