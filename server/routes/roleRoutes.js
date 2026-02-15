const express = require("express");
const router = express.Router();
const Role = require("../models/Role");
const auth = require("../middlewares/authMiddleware");
const checkPermission = require("../middlewares/checkPermission");

// 👉 GET ALL ROLES
router.get(
  "/",
  auth,
  checkPermission("role.view"),
  async (req, res) => {
    const roles = await Role.find().populate("permissions");
    res.json(roles);
  }
);

// 👉 CREATE ROLE
router.post(
  "/",
  auth,
  checkPermission("role.create"),
  async (req, res) => {
    const role = await Role.create(req.body);
    res.json(role);
  }
);

module.exports = router;
