const express = require("express");
const router = express.Router();

const {
    loginAdmin, getMe, logoutAdmin,
} = require("../controllers/authController")

const { protectAdmin } = require("../middleware/authMiddleware");

// public route
router.post("/login", loginAdmin);

// protected routes

router.get("/me", protectAdmin, getMe);
router.post("/logout", protectAdmin, logoutAdmin);

module.exports = router;