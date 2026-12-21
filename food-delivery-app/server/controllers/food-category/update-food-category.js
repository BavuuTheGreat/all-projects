import { FoodCategory } from "../../schemas/food-category.js"

export const updateFoodCategoryController = async (request, response) => {
    try {
        const { id } = request.params;
        const name = request.body.name?.trim();
        if (!name) {
            return response.status(400).json({ message: "Category name is required" });
        }

        const foodCategory = await FoodCategory.findByIdAndUpdate(
            id,
            { categoryName: name },
            { returnDocument: "after" },
        );

        if (!foodCategory) {
            return response.status(404).json({ message: "food category not found" });
        }

        response
            .status(200)
            .json({ message: "food category updated", foodCategory });

    } catch (err) {
        if (err.code === 11000) {
            return response.status(409).json({ message: "That category already exists" });
        }
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};
