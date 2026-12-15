
const mongoose = require("mongoose");

const toolSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Tool name is required"],
            trim: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        logo: {
            type: String,
            default: "",
        },
        websiteUrl: {
            type: String,
            required: true,
            trim: true,
        },
        company: {
            type: String,
            trim: true,
            default: "",
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true,
        },
        pricing: {
            type: String,
            enum: ["Free", "Freemium", "Paid"],
            default: "Freemium",
        },
        tags: {
            type: [String],
            default: [],
        },
        features: {
            type: [String],
            default: [],
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
        featured: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Tool", toolSchema);
