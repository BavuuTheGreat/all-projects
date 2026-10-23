import mongoose from "mongoose";

export const requireDatabase = (request, response, next) => {
    if (mongoose.connection.readyState !== 1) {
        return response.status(503).json({
            message: "Database is not connected. Check MONGODB_URI in .env.",
        });
    }
    next();
};
