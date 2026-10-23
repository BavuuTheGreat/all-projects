import mongoose from "mongoose";

const foodCategorySchema = new mongoose.Schema(
    {
        categoryName: { type: String, required: true, unique: true, trim: true },
    },
    { timestamps: true, toJSON: { virtuals: true } },
);

export const FoodCategory = mongoose.model("FoodCategory", foodCategorySchema);
