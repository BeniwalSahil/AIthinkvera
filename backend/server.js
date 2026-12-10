require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

// macOS commonly reserves port 5000 for AirPlay Receiver (AirTunes).
// Keep the port configurable, but use a non-conflicting local default.
const PORT = Number(process.env.PORT) || 5001;

const startServer = async () => {
    try {
        await connectDB();

        const server = app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

        server.on("error", (error) => {
            if (error.code === "EADDRINUSE") {
                console.error(
                    `Port ${PORT} is already in use. Set a different PORT in backend/.env and try again.`
                );
            } else {
                console.error("Server failed to start:", error.message);
            }

            process.exitCode = 1;
        });
    } catch (error) {
        console.error(`Server starting failed:`, error.message);
        process.exit(1);
    }
}

startServer();
