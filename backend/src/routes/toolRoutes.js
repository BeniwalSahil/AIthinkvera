
const express = require("express");
const router = express.Router();

const { createTool, getAllTools, getToolById, updateTool, deleteTool, } = require("../controllers/toolController");

const {
    protectAdmin,
    authorizationRoles,
} = require("../middleware/authMiddleware");

// All routes require admin authentication
router.use(protectAdmin);

// Create Tool
router.post(
    "/",
    authorizationRoles("super-admin", "admin"),
    createTool
);

// Get All Tools
router.get("/", getAllTools);

// Get Single Tool
router.get("/:id", getToolById);

// Update Tool
router.put(
    "/:id",
    authorizationRoles("super-admin", "admin"),
    updateTool
);

// Delete Tool
router.delete(
    "/:id",
    authorizationRoles("super-admin"),
    deleteTool
);

module.exports = router;
