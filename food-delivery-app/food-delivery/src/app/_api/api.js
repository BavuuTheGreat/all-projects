import axios from "axios";

import { getToken } from "@/lib/session";
import { getAdminToken } from "@/app/admin/lib/admin-store";

export const server = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:1000",
    headers: { "Content-Type": "application/json"},
});

const withToken = (token) => ({ headers: { Authorization: `Bearer ${token}` } });
const asUser = () => withToken(getToken());
const asAdmin = () => withToken(getAdminToken());

// ---- auth ----

export async function login({ email, password }) {
    const { data } = await server.post("/auth/login", { email, password });
    return data;
}

export async function signUp({ email, password }) {
    const { data } = await server.post("/auth/sign-up", { email, password });
    return data;
}

export async function adminLogin({ email, password }) {
    const { data } = await server.post("/auth/admin-login", { email, password });
    return data;
}

// ---- menu ----

export async function getCategories() {
    const { data } = await server.get("/food-categories");
    return data.foodCategories.map(({ id, categoryName }) => ({ id, name: categoryName }));
}

export async function getFoods() {
    const { data } = await server.get("/foods");
    return data.foods.map(({ id, name, price, ingredients, image, categoryId }) => ({
        id, name, price, ingredients, image, categoryId,
    }));
}

export async function getMenu() {
    const [categories, foods] = await Promise.all([getCategories(), getFoods()]);
    return { categories, foods };
}

export async function createCategory(name) {
    const { data } = await server.post("/food-categories", { name }, asAdmin());
    return data;
}

export async function deleteCategory(id) {
    const { data } = await server.delete(`/food-categories/${id}`, asAdmin());
    return data;
}

export async function createFood(values) {
    const { data } = await server.post("/foods", values, asAdmin());
    return data;
}

export async function updateFood(id, values) {
    const { data } = await server.put(`/foods/${id}`, values, asAdmin());
    return data;
}

export async function deleteFood(id) {
    const { data } = await server.delete(`/foods/${id}`, asAdmin());
    return data;
}

// ---- orders ----

export async function getCart() {
    const { data } = await server.get("/orders/cart", asUser());
    return data.cart;
}

export async function saveCart({ items }) {
    const { data } = await server.put("/orders/cart", { items }, asUser());
    return data;
}

export async function placeOrder({ items, address }) {
    const { data } = await server.post("/orders", { items, address }, asUser());
    return data;
}

export async function getMyOrders() {
    const { data } = await server.get("/orders/mine", asUser());
    return data.orders;
}

export async function getAllOrders() {
    const { data } = await server.get("/orders", asAdmin());
    return data.orders;
}

export async function updateOrderStatus({ orderIds, status }) {
    const { data } = await server.patch("/orders/status", { orderIds, status }, asAdmin());
    return data;
}
