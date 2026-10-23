import { FoodCategory } from "../../schemas/food-category.js";

export const createFoodCategoryController = async (request, response) => {
    try {
        const name = request.body.name?.trim();
        if (!name) {
            return response.status(400).json({ message: "Category name is required" });
        }

        const foodCategory = await FoodCategory.create({ categoryName: name });

        response
            .status(201)
            .json({ message: "food category created", foodCategory });

    } catch (err) {
        if (err.code === 11000) {
            return response.status(409).json({ message: "That category already exists" });
        }
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
}
