const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const adminSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Admin name is required"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: 8,
            select: false,
        },
        role: {
            type: String,
            enum: ["super-admin", "admin", "editor"],
            default: "admin"
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active"
        },
        lastLogin: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true
    }
);

adminSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    const salt = await bcrypt.genSalt(12);

    this.password = await bcrypt.hash(
        String(this.password),
        salt
    );
});

// compare the entered password with the hashpassword 

adminSchema.methods.comparePassword = async function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password);
};

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;
