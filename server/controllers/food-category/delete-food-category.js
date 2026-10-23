import { FoodCategory } from "../../schemas/food-category.js"
import { Food } from "../../schemas/food.js"

// Deleting a category also deletes the dishes in it.
export const deleteFoodCategoryController = async (request, response) => {
    try {
        const { id } = request.params;
        const foodCategory = await FoodCategory.findByIdAndDelete(id);

        if (!foodCategory) {
            return response.status(404).json({ message: "food category not found" });
        }

        await Food.deleteMany({ categoryId: id });
        response.status(200).json({ message: "food category deleted" });
    } catch (err) {
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};
