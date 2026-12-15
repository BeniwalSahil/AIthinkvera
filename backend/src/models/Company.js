
const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Company name is required"],
            trim: true,
        },

        website: {
            type: String,
            trim: true,
            default: "",
        },

        email: {
            type: String,
            trim: true,
            lowercase: true,
            default: "",
        },

        category: {
            type: String,
            trim: true,
            default: "",
        },

        foundedYear: {
            type: Number,
            default: null,
        },

        headquarters: {
            type: String,
            trim: true,
            default: "",
        },

        logo: {
            type: String,
            default: "",
        },

        description: {
            type: String,
            trim: true,
            default: "",
        },

        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Company", companySchema);
