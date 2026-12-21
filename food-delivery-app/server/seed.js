// Adds the starter menu when the database has no categories yet.
// Run with: npm run seed
import mongoose from "mongoose";
import connectDB from "./connectDB.js";
import { FoodCategory } from "./schemas/food-category.js";
import { Food } from "./schemas/food.js";

const categories = ["Appetizers", "Salads", "Pizzas", "Main dishes", "Desserts"];

const foods = [
    {
        name: "Sunshine Stackers",
        price: 12.99,
        ingredients: "Pancakes, fresh berries, maple syrup, whipped butter",
        category: "Desserts",
    },
    {
        name: "Garden Greens",
        price: 8.5,
        ingredients: "Romaine, cherry tomato, cucumber, house dressing",
        category: "Salads",
    },
];

await connectDB();

if (await FoodCategory.exists({})) {
    console.log("Menu already has categories, nothing to seed.");
} else {
    const created = await FoodCategory.insertMany(categories.map((categoryName) => ({ categoryName })));
    const idByName = Object.fromEntries(created.map((category) => [category.categoryName, category._id]));

    await Food.insertMany(
        foods.map(({ category, ...food }) => ({ ...food, categoryId: idByName[category] })),
    );
    console.log(`Seeded ${created.length} categories and ${foods.length} foods.`);
}

await mongoose.disconnect();
