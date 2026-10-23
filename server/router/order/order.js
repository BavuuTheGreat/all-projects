import express from "express"
import { requireDatabase } from "../../middleware/require-database.js";
import {
    getCartController,
    saveCartController,
    placeOrderController,
    getOrdersController,
} from "../../controllers/order/order.js";

const router = express.Router()

router.use(requireDatabase);

router.get('/cart/:userId', getCartController);
router.put('/cart', saveCartController);
router.post('/', placeOrderController);
router.get('/:userId', getOrdersController);

export default router
