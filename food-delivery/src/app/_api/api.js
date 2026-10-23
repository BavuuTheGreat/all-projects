import axios from "axios";

export const server = axios.create({
    baseURL: "http://localhost:1000",
    headers: { "Content-Type": "application/json"},
});

export async function login({ email, password }) {
    const { data } = await server.post("/auth/login", { email, password });
    return data;
}

export async function signUp({ email, password }) {
    const { data } = await server.post("/auth/sign-up", { email, password });
    return data;
}

export async function saveCart({ userId, items }) {
    const { data } = await server.put("/orders/cart", { userId, items });
    return data;
}

export async function placeOrder({ userId, items }) {
    const { data } = await server.post("/orders", { userId, items });
    return data;
}
