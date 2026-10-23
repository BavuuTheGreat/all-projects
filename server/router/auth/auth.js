import express from "express"
import bcrypt from "bcryptjs";
import { User } from "../../schemas/user-schema.js";
import { loginController } from "../../controllers/auth/auth.js";
import { requireDatabase } from "../../middleware/require-database.js";


const router = express.Router()

router.post('/login', requireDatabase, loginController);


router.post('/sign-up', requireDatabase, async (request, response) => {
    try {
        const { email, password } = request.body;

        if (!email || !password) {
            return response.status(400).json({ message: "Email and password are required" });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return response.status(409).json({ message: "Email is already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ email: normalizedEmail, password: hashedPassword });
        response.status(201).json({
            message: "User created",
            user: { id: user._id, email: user.email },
        });
    } catch (err) {
        if (err.code === 11000) {
            return response.status(409).json({ message: "Email is already registered" });
        }
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
})

export default router
