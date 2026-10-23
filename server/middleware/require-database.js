import connectDB from "../connectDB.js";

export const requireDatabase = async (request, response, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("Database connection failed:", error.message);
        response.status(503).json({
            message: "Database is not connected. Check MONGODB_URI in .env.",
        });
    }
};
