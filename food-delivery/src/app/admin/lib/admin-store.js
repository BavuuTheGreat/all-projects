// Simple localStorage helpers. No backend needed for the admin screens yet.

const ADMIN_KEY = "nomnom-admin-email"
const DATA_KEY = "nomnom-admin-data"

const defaultData = {
  categories: [
    { id: "c1", name: "Appetizers" },
    { id: "c2", name: "Salads" },
    { id: "c3", name: "Pizzas" },
    { id: "c4", name: "Main dishes" },
    { id: "c5", name: "Desserts" },
  ],
  foods: [
    {
      id: "f1",
      name: "Sunshine Stackers",
      price: 12.99,
      ingredients: "Pancakes, fresh berries, maple syrup, whipped butter",
      categoryId: "c5",
    },
    {
      id: "f2",
      name: "Garden Greens",
      price: 8.5,
      ingredients: "Romaine, cherry tomato, cucumber, house dressing",
      categoryId: "c2",
    },
  ],
  orders: [],
}

export function newId() {
  return Math.random().toString(36).slice(2, 10)
}

// ---- admin email ----

export function getAdminEmail() {
  if (typeof window === "undefined") return null
  return window.localStorage.getItem(ADMIN_KEY)
}

export function saveAdminEmail(email) {
  window.localStorage.setItem(ADMIN_KEY, email.trim().toLowerCase())
}

export function clearAdminEmail() {
  window.localStorage.removeItem(ADMIN_KEY)
}

// ---- categories / foods / orders ----

export function loadData() {
  if (typeof window === "undefined") return defaultData

  const raw = window.localStorage.getItem(DATA_KEY)
  if (!raw) return { ...defaultData, orders: makeDemoOrders() }

  try {
    const saved = JSON.parse(raw)
    return {
      categories: saved.categories || [],
      foods: saved.foods || [],
      orders: saved.orders || [],
    }
  } catch {
    return { ...defaultData, orders: makeDemoOrders() }
  }
}

// Fired on window after every save so other parts of the app
// (like the home page menu) can reload without a refresh.
export const DATA_CHANGED_EVENT = "nomnom-data-changed"

export function saveData(data) {
  window.localStorage.setItem(DATA_KEY, JSON.stringify(data))
  window.dispatchEvent(new Event(DATA_CHANGED_EVENT))
}

// Placeholder rows so the orders table has something to show
// until the real /orders endpoint exists.
function makeDemoOrders() {
  const states = ["Pending", "Pending", "Pending", "Delivered", "Delivered", "Cancelled"]

  return states.map((state, index) => ({
    id: newId(),
    number: index + 1,
    customer: "test@gmail.com",
    foodCount: 2,
    date: "2024/12/20",
    total: 26.97,
    address: "Sukhbaatar district, 1st khoroo, Ulaanbaatar",
    state,
  }))
}

// ---- session ----

const SESSION_KEY = "nomnom-admin-session"

export function isLoggedIn() {
  if (typeof window === "undefined") return false
  return window.localStorage.getItem(SESSION_KEY) === "1"
}

export function startSession() {
  window.localStorage.setItem(SESSION_KEY, "1")
}

export function endSession() {
  window.localStorage.removeItem(SESSION_KEY)
}
