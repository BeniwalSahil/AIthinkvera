
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Admin = require("../src/models/Admin");

const createSuperAdmin = async () => {
    try {
        const { SUPER_ADMIN_NAME, SUPER_ADMIN_EMAIL, SUPER_ADMIN_PASSWORD } = process.env;

        if (!SUPER_ADMIN_NAME || !SUPER_ADMIN_EMAIL || !SUPER_ADMIN_PASSWORD) {
            throw new Error("Super Admin environment variables are missing.");
        }

        if (SUPER_ADMIN_PASSWORD.length < 8) {
            throw new Error("Super Admin password must be at least 8 characters.");
        }

        await connectDB();

        const email = SUPER_ADMIN_EMAIL.trim().toLowerCase();

        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin) {
            console.log("An admin with this email already exists.");
            return;
        }

        const admin = await Admin.create({
            name: SUPER_ADMIN_NAME,
            email,
            password: SUPER_ADMIN_PASSWORD,
            role: "super-admin",
            status: "active",
        });

        console.log("Super Admin created successfully!");
        console.log("Admin ID:", admin._id);
        console.log("Email:", admin.email);

    } catch (error) {
        console.error("Super Admin Creation Failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

createSuperAdmin();
