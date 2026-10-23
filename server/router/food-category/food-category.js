import express from "express"
import { requireDatabase } from "../../middleware/require-database.js";
import { requireAdmin } from "../../middleware/auth.js";
import { getFoodCategoryController } from "../../controllers/food-category/get-food-category.js";
import { createFoodCategoryController } from "../../controllers/food-category/create-food-category.js";
import { updateFoodCategoryController } from "../../controllers/food-category/update-food-category.js";
import { deleteFoodCategoryController } from "../../controllers/food-category/delete-food-category.js";

const router = express.Router()

router.use(requireDatabase);

router.get('/', getFoodCategoryController);
router.post('/', requireAdmin, createFoodCategoryController);
router.put('/:id', requireAdmin, updateFoodCategoryController);
router.delete('/:id', requireAdmin, deleteFoodCategoryController);

export default router
