const express = require("express");
const router = express.Router();
const userService = require("../services/ProductService");

router.post("/", async (req, res) => {
  const user = await userService.create(req.body);
  res.status(201).json(user);
});

router.get("/admins", async (req, res) => {
  const admins = await userService.getAllAdmins();
  res.json(admins);
});

module.exports = router;
