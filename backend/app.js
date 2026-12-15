const categoryRoutes = require("./src/routes/categoryRoutes");

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");



const app = express();

const authRoutes = require("./src/routes/authRoutes");
const toolRoutes = require("./src/routes/toolRoutes");
const companyRoutes = require("./src/routes/companyRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");

app.use(helmet());

const frontendOrigin =
    process.env.FRONTEND_URL ||
    process.env.FRONTEND_URI ||
    "http://localhost:3000";

app.use(cors({
    origin: (origin, callback) => {
        const isLocalDevelopmentOrigin =
            !origin || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);

        if (origin === frontendOrigin || isLocalDevelopmentOrigin) {
            return callback(null, true);
        }

        return callback(new Error("Origin is not allowed by CORS"));
    },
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
app.use("/api/companies", companyRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Aithinkvera Backend is running.",
    });
});

app.use("/api/auth", authRoutes);


module.exports = app;
