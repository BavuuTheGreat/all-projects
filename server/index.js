import express from "express";
import cors from "cors";
import authRouter from "./router/auth/auth.js";
import orderRouter from "./router/order/order.js";
import connectDB from "./connectDB.js";


const app = express()
app.use(cors({ origin: ["http://localhost:3000", "http://127.0.0.1:3000"] }));
app.use(express.json());

const PORT = 1000;

connectDB().catch((error) => {
    console.error("Database connection failed:", error.message);
});

app.get('/api/health', (request, response) => {
    response.json({ message: `API HEALTHY RUNNING ON ${PORT}` });
});
app.get("/todo", (request, response) => {
    response.status(200).json({ message: "hello" })
})
app.post('/todo', (request, response) => {
    response.json({ message: `YOU ARE CALLING ${PORT}` });
});

app.delete("/todo", (request, response) => {
    response.json({ message: `YOU ARE CALLING DELETE ${PORT}` });
});

app.put("/todo", (request, response) => {
    response.json({ message: `YOU ARE CALLING UPDATE ${PORT}` });
});


app.use(authRouter);
app.use("/auth", authRouter);
app.use("/orders", orderRouter);



app.listen(PORT, () => {
    console.log(`server is running, on port ${PORT}`);
});
