import express from "express"
import { requireDatabase } from "../../middleware/require-database.js";
import { requireAuth, requireAdmin } from "../../middleware/auth.js";
import {
    getCartController,
    saveCartController,
    placeOrderController,
    getMyOrdersController,
    getAllOrdersController,
    updateOrderStatusController,
} from "../../controllers/order/order.js";

const router = express.Router()

router.use(requireDatabase);

router.get('/cart', requireAuth, getCartController);
router.put('/cart', requireAuth, saveCartController);
router.post('/', requireAuth, placeOrderController);
router.get('/mine', requireAuth, getMyOrdersController);
router.get('/', requireAdmin, getAllOrdersController);
router.patch('/status', requireAdmin, updateOrderStatusController);

export default router
