const express = require("express");
const router = express.Router();
const Activity = require("../models/activity_model");
const { protect } = require("../middleware/auth_middleware");

router.use(protect);

router.get("/", async (req, res) => {
  const logs = await Activity.find({ performedBy: req.user.id })
    .sort({ createdAt: -1 })
    .limit(50);

  res.json(logs);
});

module.exports = router;