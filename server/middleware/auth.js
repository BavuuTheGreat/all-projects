import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export const createToken = (user) =>
    jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, {
        expiresIn: "7d",
    });

// Reads "Authorization: Bearer <token>" and puts the user on request.user.
export const requireAuth = (request, response, next) => {
    const header = request.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) {
        return response.status(401).json({ message: "Please log in" });
    }

    try {
        request.user = jwt.verify(token, JWT_SECRET);
        next();
    } catch {
        response.status(401).json({ message: "Your session has expired. Please log in again." });
    }
};

export const requireAdmin = (request, response, next) => {
    requireAuth(request, response, () => {
        if (request.user.role !== "admin") {
            return response.status(403).json({ message: "Admins only" });
        }
        next();
    });
};
