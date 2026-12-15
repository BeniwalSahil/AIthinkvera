
const express = require("express");
const router = express.Router();

const {
    createCompany,
    getCompanies,
    getCompanyById,
    updateCompany,
    deleteCompany,
    updateCompanyStatus,
} = require("../controllers/companyController");

// Correct middleware import
const { protectAdmin, authorizationRoles } = require("../middleware/authMiddleware");

// Protect all company routes
router.use(protectAdmin);

router.post("/", authorizationRoles("super-admin", "admin"), createCompany);
router.get("/", getCompanies);
router.get("/:id", getCompanyById);
router.put("/:id", authorizationRoles("super-admin", "admin"), updateCompany);
router.delete("/:id", authorizationRoles("super-admin"), deleteCompany);
router.patch("/:id/status", authorizationRoles("super-admin", "admin"), updateCompanyStatus);

module.exports = router;
