/** @format */

const express = require("express");
const router = express.Router();

const {
  AddCategories,
  AfficherCategories,
  AfficherByIdCategories,
} = require("../Controller/categories.controller");

router.get("/categories", AfficherCategories);
router.get("/categories/:id", AfficherByIdCategories);
router.post("/categories", AddCategories);

module.exports = router;
