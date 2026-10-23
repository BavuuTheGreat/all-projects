import express from "express"
import { requireDatabase } from "../../middleware/require-database.js";
import { requireAdmin } from "../../middleware/auth.js";
import {
    getFoodsController,
    createFoodController,
    updateFoodController,
    deleteFoodController,
} from "../../controllers/food/food.js";

const router = express.Router()

router.use(requireDatabase);

router.get('/', getFoodsController);
router.post('/', requireAdmin, createFoodController);
router.put('/:id', requireAdmin, updateFoodController);
router.delete('/:id', requireAdmin, deleteFoodController);

export default router
