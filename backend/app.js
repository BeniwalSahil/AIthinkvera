const categoryRoutes = require("./src/routes/categoryRoutes");

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");



const app = express();

const authRoutes = require("./src/routes/authRoutes");
const toolRoutes = require("./src/routes/toolRoutes");
app.use(helmet());

const frontendOrigin =
    process.env.FRONTEND_URL ||
    process.env.FRONTEND_URI ||
    "http://localhost:3000";

app.use(cors({
    origin: frontendOrigin,
    credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

if (process.env.NODE_ENV !== "production") {
    app.use(morgan("dev"));
}

app.use("/api/categories", categoryRoutes);
app.use("/api/tools", toolRoutes);


app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Aithinkvera Backend is running.",
    });
});

app.use("/api/auth", authRoutes);


module.exports = app;
