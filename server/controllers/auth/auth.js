import bcrypt from "bcryptjs";
import { User } from "../../schemas/user-schema.js";
import { createToken } from "../../middleware/auth.js";

const authResponse = (user) => ({
    user: { id: user._id, email: user.email, role: user.role },
    token: createToken(user),
});

// Returns the user when the email and password match, otherwise sends the error.
const checkCredentials = async (request, response) => {
    const { email, password } = request.body;

    if (!email || !password) {
        response.status(400).json({ message: "Email and password are required" });
        return null;
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
        response.status(404).json({ message: "User not found" });
        return null;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        response.status(401).json({ message: "Incorrect password" });
        return null;
    }

    return user;
};

export const loginController = async (request, response) => {
    try {
        const user = await checkCredentials(request, response);
        if (!user) return;

        response.status(200).json({ message: "Login successful", ...authResponse(user) });
    } catch (err) {
        response.status(500).json({ message: "Internal Server Error", error: err })
    }
}

export const signUpController = async (request, response) => {
    try {
        const { email, password } = request.body;

        if (!email || !password) {
            return response.status(400).json({ message: "Email and password are required" });
        }
        if (password.length < 8) {
            return response.status(400).json({ message: "Password must be at least 8 characters" });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return response.status(409).json({ message: "Email is already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ email: normalizedEmail, password: hashedPassword });
        response.status(201).json({ message: "User created", ...authResponse(user) });
    } catch (err) {
        if (err.code === 11000) {
            return response.status(409).json({ message: "Email is already registered" });
        }
        response.status(500).json({ message: "Internal Server Error", error: err });
    }
}

// Logs in to the admin dashboard. While no admin exists yet, the first
// account that logs in here becomes the admin.
export const adminLoginController = async (request, response) => {
    try {
        const user = await checkCredentials(request, response);
        if (!user) return;

        if (user.role !== "admin") {
            const hasAdmin = await User.exists({ role: "admin" });
            if (hasAdmin) {
                return response.status(403).json({ message: "This account is not an admin" });
            }
            user.role = "admin";
            await user.save();
        }

        response.status(200).json({ message: "Login successful", ...authResponse(user) });
    } catch (err) {
        response.status(500).json({ message: "Internal Server Error", error: err })
    }
}
