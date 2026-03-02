const express = require("express");
const router = express.Router();

const { signup, login, refreshToken, logout } = require("../controllers/auth_controller");
const { loginLimiter } = require("../middleware/ratelimit_middleware");

// Signup (No rate limit)
router.post("/signup", signup);

// Login (Rate limited - 3 attempts per 10 min)
router.post("/login", loginLimiter, login);

// Refresh token
router.post("/refresh", refreshToken);
router.post("/logout", logout);

module.exports = router;