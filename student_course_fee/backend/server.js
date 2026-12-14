import app from "./app.js";
import pool from "./config/db.js";
import {config} from "./config/config.js";


async function startServer() {
    try {
        await pool.query("SELECT NOW()");

        console.log("PostgreSQL connected successfully");

        app.listen(config.port, () => {
            console.log(`Server running on port ${config.port}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
}

startServer();
