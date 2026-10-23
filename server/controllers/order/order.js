import { Order, calculateTotal } from "../../schemas/order-schema.js";

const ORDER_STATUSES = ["pending", "delivered", "cancelled"];

const cleanItems = (items) =>
    items.map(({ id, foodId, name, price, quantity }) => ({
        foodId: foodId ?? id,
        name,
        price,
        quantity,
    }));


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

        const cartItems = cleanItems(items);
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

        const orderItems = cleanItems(items);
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
