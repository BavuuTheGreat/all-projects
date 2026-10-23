import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        price: { type: Number, required: true, min: 0 },
        ingredients: { type: String, default: "", trim: true },
        // Resized JPEG data URL from the admin dish form (or an image URL).
        image: { type: String, default: "" },
        categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "FoodCategory", required: true },
    },
    { timestamps: true, toJSON: { virtuals: true } },
);

export const Food = mongoose.model("Food", foodSchema);
