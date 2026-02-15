const router = require("express").Router();
const Permission = require("../models/Permission");
const auth = require("../middlewares/authMiddleware");

router.get("/permissions", auth, async (req, res) => {
  res.json(await Permission.find());
});

module.exports = router;
