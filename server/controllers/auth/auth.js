import bcrypt from "bcryptjs";
import { User } from "../../schemas/user-schema.js";

export const loginController = async (request, response) => {
    try {
        const { email, password } = request.body;

        if (!email || !password) {
            return response.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return response.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return response.status(401).json({ message: "Incorrect password" });
        }

        response.status(200).json({
            message: "Login successful",
            user: { id: user._id, email: user.email },
        });
    } catch (err) {
        response.status(500).json({ message: "Internal Server Error", error: err })
    }
}

