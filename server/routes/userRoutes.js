const express = require("express");
const router = express.Router();
const User = require("../models/User");
const auth = require("../middlewares/authMiddleware");
const checkPermission = require("../middlewares/checkPermission");

// GET USERS
router.get(
  "/",
  auth,
  checkPermission("user.view"),
  async (req, res) => {
    const users = await User.find().populate("role");
    res.json(users);
  }
);

module.exports = router;
