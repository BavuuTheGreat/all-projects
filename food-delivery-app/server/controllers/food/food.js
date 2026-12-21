import { Food } from "../../schemas/food.js";
import { FoodCategory } from "../../schemas/food-category.js";

const pickFood = ({ name, price, ingredients, image, categoryId }) => ({
    name,
    price,
    ingredients,
    image,
    categoryId,
});

export const getFoodsController = async (request, response) => {
    try {
        const foods = await Food.find().sort({ createdAt: 1 });
        response.status(200).json({ message: "foods found", foods });
    } catch (err) {
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};

export const createFoodController = async (request, response) => {
    try {
        const values = pickFood(request.body);
        if (!(await FoodCategory.exists({ _id: values.categoryId }))) {
            return response.status(400).json({ message: "Pick an existing category" });
        }

        const food = await Food.create(values);
        response.status(201).json({ message: "food created", food });
    } catch (err) {
        if (err.name === "ValidationError" || err.name === "CastError") {
            return response.status(400).json({ message: err.message });
        }
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};

export const updateFoodController = async (request, response) => {
    try {
        const food = await Food.findByIdAndUpdate(request.params.id, pickFood(request.body), {
            returnDocument: "after",
            runValidators: true,
        });

        if (!food) {
            return response.status(404).json({ message: "food not found" });
        }
        response.status(200).json({ message: "food updated", food });
    } catch (err) {
        if (err.name === "ValidationError" || err.name === "CastError") {
            return response.status(400).json({ message: err.message });
        }
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};

export const deleteFoodController = async (request, response) => {
    try {
        const food = await Food.findByIdAndDelete(request.params.id);

        if (!food) {
            return response.status(404).json({ message: "food not found" });
        }
        response.status(200).json({ message: "food deleted" });
    } catch (err) {
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
};
