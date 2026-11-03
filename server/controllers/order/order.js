import mongoose from "mongoose";
import { Order, calculateTotal } from "../../schemas/order-schema.js";
import { Food } from "../../schemas/food.js";

const ORDER_STATUSES = ["pending", "delivered", "cancelled"];

// Builds order items from the menu in the database. Only the dish id and
// quantity come from the browser; the name and price are always the menu's,
// so a customer cannot change what they pay. Dishes that are no longer on the
// menu are returned in `missing`.
const priceItems = async (items) => {
    const wanted = items
        .map(({ id, foodId, quantity }) => ({
            foodId: String(foodId ?? id ?? ""),
            quantity: Math.floor(Number(quantity)),
        }))
        .filter((item) => item.quantity >= 1);

    const ids = wanted
        .map((item) => item.foodId)
        .filter((foodId) => mongoose.isValidObjectId(foodId));
    const foods = await Food.find({ _id: { $in: ids } });
    const foodsById = new Map(foods.map((food) => [String(food._id), food]));

    const priced = [];
    const missing = [];
    for (const item of wanted) {
        const food = foodsById.get(item.foodId);
        if (!food) {
            missing.push(item.foodId);
            continue;
        }
        priced.push({
            foodId: item.foodId,
            name: food.name,
            price: food.price,
            quantity: Math.min(item.quantity, 99),
        });
    }
    return { items: priced, missing };
};


export const getCartController = async (request, response) => {
    try {
        const cart = await Order.findOne({ user: request.user.id, status: "cart" });
        response.status(200).json({ message: "cart found", cart });
    } catch (err) {
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};


export const saveCartController = async (request, response) => {
    try {
        const { items } = request.body;
        if (!Array.isArray(items)) {
            return response.status(400).json({ message: "items are required" });
        }

        // Dishes removed from the menu are dropped from the saved cart.
        const { items: cartItems } = await priceItems(items);
        const cart = await Order.findOneAndUpdate(
            { user: request.user.id, status: "cart" },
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
        const { items, address } = request.body;
        if (!Array.isArray(items) || items.length === 0) {
            return response.status(400).json({ message: "Add at least one item to your cart" });
        }
        if (!address?.trim()) {
            return response.status(400).json({ message: "Add a delivery address first" });
        }

        const { items: orderItems, missing } = await priceItems(items);
        if (missing.length > 0) {
            return response.status(400).json({
                message: "Some dishes in your cart are no longer on the menu. Remove them and try again.",
                missing,
            });
        }
        if (orderItems.length === 0) {
            return response.status(400).json({ message: "Add at least one item to your cart" });
        }

        const order = await Order.create({
            user: request.user.id,
            items: orderItems,
            totalPrice: calculateTotal(orderItems),
            address,
            status: "pending",
        });

        await Order.deleteOne({ user: request.user.id, status: "cart" });

        response.status(201).json({ message: "order placed", order });
    } catch (err) {
        if (err.name === "ValidationError") {
            return response.status(400).json({ message: err.message });
        }
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};

export const getMyOrdersController = async (request, response) => {
    try {
        const orders = await Order.find({ user: request.user.id, status: { $ne: "cart" } })
            .sort({ createdAt: -1 });
        response.status(200).json({ message: "orders found", orders });
    } catch (err) {
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};

// Admin: every placed order, newest first, with the customer's email.
export const getAllOrdersController = async (request, response) => {
    try {
        const orders = await Order.find({ status: { $ne: "cart" } })
            .sort({ createdAt: -1 })
            .populate("user", "email");
        response.status(200).json({ message: "orders found", orders });
    } catch (err) {
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};

// Admin: set the status of one or more orders.
export const updateOrderStatusController = async (request, response) => {
    try {
        const { orderIds, status } = request.body;
        if (!Array.isArray(orderIds) || orderIds.length === 0 || !ORDER_STATUSES.includes(status)) {
            return response.status(400).json({ message: "orderIds and a valid status are required" });
        }

        const result = await Order.updateMany(
            { _id: { $in: orderIds }, status: { $ne: "cart" } },
            { status },
        );
        response.status(200).json({ message: "orders updated", updated: result.modifiedCount });
    } catch (err) {
        if (err.name === "CastError") {
            return response.status(400).json({ message: "Invalid order id" });
        }
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};
