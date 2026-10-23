import mongoose from "mongoose"


const orderItemSchema = new mongoose.Schema(
    {
        foodId: { type: String, required: true },
        name: { type: String, required: true, trim: true },
        price: { type: Number, required: true, min: 0 },
        quantity: { type: Number, required: true, min: 1 },
    },
    { _id: false },
)

const orderSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        items: { type: [orderItemSchema], default: [] },
        totalPrice: { type: Number, required: true, min: 0, default: 0 },
        address: { type: String, default: "", trim: true },
        status: {
            type: String,
            enum: ["cart", "pending", "delivered", "cancelled"],
            default: "cart",
        },
    },
    { timestamps: true },
)


orderSchema.index(
    { user: 1 },
    { unique: true, partialFilterExpression: { status: "cart" } },
)

export const calculateTotal = (items) =>
    items.reduce((sum, item) => sum + item.price * item.quantity, 0)

export const Order = mongoose.model("Order", orderSchema)
