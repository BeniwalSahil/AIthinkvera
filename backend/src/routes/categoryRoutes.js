
const express = require("express");
const router = express.Router();

const {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
} = require("../controllers/categoryController");

const { protectAdmin, authorizationRoles } = require("../middleware/authMiddleware");

// All category routes require admin authentication
router.use(protectAdmin);

// Create category
router.post(
    "/",
    authorizationRoles("super-admin", "admin"),
    createCategory
);

// Get all categories
router.get("/", getAllCategories);

// Get single category
router.get("/:id", getCategoryById);

// Update category
router.put(
    "/:id",
    authorizationRoles("super-admin", "admin"),
    updateCategory
);

// Delete category
router.delete(
    "/:id",
    authorizationRoles("super-admin"),
    deleteCategory
);

module.exports = router;
