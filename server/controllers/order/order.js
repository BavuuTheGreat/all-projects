import mongoose from "mongoose";
import { Order, calculateTotal } from "../../schemas/order-schema.js";


const cleanItems = (items) =>
    items.map(({ id, foodId, name, price, quantity }) => ({
        foodId: foodId ?? id,
        name,
        price,
        quantity,
    }));

const isValidUser = (userId) => mongoose.isValidObjectId(userId);


export const getCartController = async (request, response) => {
    try {
        const { userId } = request.params;
        if (!isValidUser(userId)) {
            return response.status(400).json({ message: "Valid userId is required" });
        }

        const cart = await Order.findOne({ user: userId, status: "cart" });
        response.status(200).json({ message: "cart found", cart });
    } catch (err) {
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};


export const saveCartController = async (request, response) => {
    try {
        const { userId, items } = request.body;
        if (!isValidUser(userId) || !Array.isArray(items)) {
            return response.status(400).json({ message: "userId and items are required" });
        }

        const cartItems = cleanItems(items);
        const cart = await Order.findOneAndUpdate(
            { user: userId, status: "cart" },
            { items: cartItems, totalPrice: calculateTotal(cartItems) },
            { upsert: true, returnDocument: "after", runValidators: true },
        );

        response.status(200).json({ message: "cart saved", cart });
    } catch (err) {
        if (err.name === "ValidationError") {
            return response.status(400).json({ message: err.message });
        }
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};


export const placeOrderController = async (request, response) => {
    try {
        const { userId, items } = request.body;
        if (!isValidUser(userId) || !Array.isArray(items) || items.length === 0) {
            return response.status(400).json({ message: "userId and at least one item are required" });
        }

        const orderItems = cleanItems(items);
        const order = await Order.create({
            user: userId,
            items: orderItems,
            totalPrice: calculateTotal(orderItems),
            status: "pending",
        });

        await Order.deleteOne({ user: userId, status: "cart" });

        response.status(201).json({ message: "order placed", order });
    } catch (err) {
        if (err.name === "ValidationError") {
            return response.status(400).json({ message: err.message });
        }
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};

export const getOrdersController = async (request, response) => {
    try {
        const { userId } = request.params;
        if (!isValidUser(userId)) {
            return response.status(400).json({ message: "Valid userId is required" });
        }

        const orders = await Order.find({ user: userId, status: { $ne: "cart" } })
            .sort({ createdAt: -1 });
        response.status(200).json({ message: "orders found", orders });
    } catch (err) {
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};
