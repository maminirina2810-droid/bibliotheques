/** @format */

const express = require("express");
const router = express.Router();
const {
  AddCategory,
  GetAllCategories,
} = require("../Controller/categories.controller");

router.post("/categories", AddCategory);
router.get("/categories", GetAllCategories);

module.exports = router;
