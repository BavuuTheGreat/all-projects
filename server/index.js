import "dotenv/config";
import express from "express";
import cors from "cors";
import authRouter from "./router/auth/auth.js";
import orderRouter from "./router/order/order.js";
import foodCategoryRouter from "./router/food-category/food-category.js";
import foodRouter from "./router/food/food.js";


const app = express()

// Extra allowed origins (e.g. the deployed frontend) come from CLIENT_ORIGINS,
// separated by commas.
const allowedOrigins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    ...(process.env.CLIENT_ORIGINS || "").split(",").map((origin) => origin.trim()).filter(Boolean),
];
app.use(cors({ origin: allowedOrigins }));
// Dish images are sent as data URLs, so allow bigger bodies than the 100kb default.
app.use(express.json({ limit: "4mb" }));

const PORT = process.env.PORT || 1000;

app.get('/', (request, response) => {
    response.json({ message: "NomNom API" });
});
app.get('/api/health', (request, response) => {
    response.json({ message: "API HEALTHY" });
});

app.use("/auth", authRouter);
app.use("/orders", orderRouter);
app.use("/food-categories", foodCategoryRouter);
app.use("/foods", foodRouter);


// Vercel imports the app and runs it itself; locally we start the server.
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`server is running, on port ${PORT}`);
    });
}

export default app;
