
const Admin = require("../models/Admin");
const jwt = require("jsonwebtoken");

const generateToken = (adminId) => {
    return jwt.sign(
        { id: adminId },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
};

// Admin Login
const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required.",
            });
        }

        const admin = await Admin.findOne({
            email: email.trim().toLowerCase(),
        }).select("+password");

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password.",
            });
        }

        if (admin.status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Your account is inactive.",
            });
        }

        const isPasswordValid = await admin.comparePassword(password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password.",
            });
        }

        const token = generateToken(admin._id);

        admin.lastLogin = new Date();
        await admin.save();

        res.cookie("adminToken", token, cookieOptions);

        return res.status(200).json({
            success: true,
            message: "Admin login successful.",
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role,
            },
        });

    } catch (error) {
        console.error("Admin Login Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error.",
        });
    }
};

const getMe = async (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            admin: {
                id: req.admin._id,
                name: req.admin.name,
                email: req.admin.email,
                role: req.admin.role,
                status: req.admin.status,
                lastLogin: req.admin.lastLogin,
            },
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch admin details",
        })
    }
};

const logoutAdmin = async (req, res) => {
    try {

        res.clearCookie("adminToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });

        return res.status(200).json({
            success: true,
            message: "Admin logged out successfully.",
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Logout failed.",
        });
    }
}

module.exports = {
    loginAdmin,
    getMe,
    logoutAdmin,
};

