import express from "express"
import {
    loginController,
    signUpController,
    adminLoginController,
} from "../../controllers/auth/auth.js";
import { requireDatabase } from "../../middleware/require-database.js";


const router = express.Router()

router.use(requireDatabase);

router.post('/login', loginController);
router.post('/sign-up', signUpController);
router.post('/admin-login', adminLoginController);

export default router
